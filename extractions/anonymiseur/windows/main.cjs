"use strict";

const {app,BrowserWindow,dialog,session,shell,Menu,ipcMain} = require("electron");
const fs = require("node:fs/promises");
const path = require("node:path");
const {createWorkshop} = require("../atelier-local");
const {desktopHandler,origin} = require("./transport.cjs");

const {noticeFor,noticeResponse} = require("./sources.cjs");
const {installMenus} = require("./menus.cjs");

const {names, translate} = require("../ui/langues.js");
const title = "Fuoricampo";
const root = path.join(process.env.LOCALAPPDATA,"IC-Lab","Anonymiseur");
const profile = path.join(root,"profil-windows");
const lastFile = path.join(profile,"derniere-video.json");
app.setName(title);
app.setAppUserModelId("ICLab.AtelierAnonymisation");
require("node:fs").mkdirSync(profile,{recursive:true});
app.setPath("userData",profile);
const languageFile = path.join(profile,"langue.txt");
const syncFs = require("node:fs");
let code = "fr";
try {
  const saved = syncFs.readFileSync(languageFile,"utf8").trim();
  if (Object.hasOwn(names,saved)) code = saved;
} catch (error) { if (error.code !== "ENOENT") throw error; }
const tr = key => translate(code,key);
const preferences = {
  get code() { return code; },
  save(next) {
    if (!Object.hasOwn(names,next)) return;
    syncFs.writeFileSync(languageFile + ".tmp",next,"utf8");
    syncFs.renameSync(languageFile + ".tmp",languageFile);
    code = next;
    // Inno Setup reads this value before displaying its language selector.
    const reg = path.join(process.env.SystemRoot,"System32","reg.exe");
    const key = "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\ICLab.AtelierAnonymisation_is1";
    const run = args => require("node:child_process").spawnSync(reg,args,{windowsHide:true,stdio:"ignore"});
    const location = require("node:child_process").spawnSync(reg,["query",key,"/v","InstallLocation","/reg:64"],
      {windowsHide:true,encoding:"utf8"});
    const folder = /REG_SZ\s+([^\r\n]+)/.exec(location.stdout || "")?.[1].trim();
    if (folder && path.resolve(folder).toLowerCase() === path.dirname(process.execPath).toLowerCase())
      run(["add",key,"/v","Inno Setup: Language","/d",code,"/f","/reg:64"]);
  }
};
let win, workshop, closing = false, canClose = false;

async function chooseVideo() {
  const result = await dialog.showOpenDialog(win,{title:tr('pickVideo'),properties:["openFile"],
    filters:[{name:tr('videos'),extensions:["mp4","m4v","mov","webm"]},{name:tr('allFiles'),extensions:["*"]}]});
  return result.canceled ? null : result.filePaths[0];
}
async function chooseFolder() {
  const result = await dialog.showOpenDialog(win,{title:tr('pickFolder'),properties:["openDirectory"]});
  return result.canceled ? null : result.filePaths[0];
}
async function chooseDestination(name) {
  const result = await dialog.showSaveDialog(win,{title:tr('pickDestination'),
    defaultPath:name,filters:[{name:"MP4",extensions:["mp4"]}]});
  return result.canceled ? null : result.filePath;
}
async function closeWindow(event) {
  if (canClose) return;
  event.preventDefault();
  if (closing) return;
  closing = true;
  try {
    if (workshop.hasActiveExport()) {
      const {response} = await dialog.showMessageBox(win,{type:"question",title,
        message:tr('closeExport'),detail:tr('closeDetail'),
        buttons:[tr('continue'),tr('stopQuit')],defaultId:0,cancelId:0});
      if (response === 0) return;
    }
    // Le même geste que lors d’un changement de page arrête la lecture et enregistre le brouillon.
    if (!win.webContents.isCrashed()) {
      await win.webContents.executeJavaScript('window.dispatchEvent(new Event("pagehide"))');
      win.webContents.session.flushStorageData();
    }
    await workshop.close();
    canClose = true;
    win.close();
  } catch (error) {
    dialog.showErrorBox(title,error.message);
  } finally { closing = false; }
}
async function start() {
  const tools = path.join(process.resourcesPath,"outils");
  const programs = {ffmpeg:path.join(tools,"ffmpeg.exe"),ffprobe:path.join(tools,"ffprobe.exe")};
  await Promise.all(Object.values(programs).map(file => fs.access(file)));
  workshop = createWorkshop({dataDir:path.join(root,"projets"),chooseVideo,chooseDestination,chooseFolder,programs});
  const open = workshop.open;
  workshop.open = async () => {
    const result = await open();
    if (result) {
      await fs.writeFile(lastFile + ".tmp",JSON.stringify(workshop.sourceFor(result.id).file),"utf8");
      await fs.rename(lastFile + ".tmp",lastFile);
    }
    return result;
  };
  const ses = session.defaultSession;
  const inventory = require(app.isPackaged ? "../ui/inventaire.json" : "./inventaire.json");
  const installDir = path.dirname(process.execPath);
  const workshopRequest = desktopHandler(workshop,details => {
    try {
      const entry = {date:new Date().toISOString(), version:app.getVersion(), ...details};
      require("node:fs").writeFileSync(path.join(profile,"diagnostic-acces.json"),JSON.stringify(entry,null,2),"utf8");
    } catch (error) { console.warn("Diagnostic d’accès",error.message); }
  });
  ses.protocol.handle("https", request => {
    const url = new URL(request.url);
    if (url.origin === origin && url.pathname.startsWith("/notices/") && request.method === "GET")
      return noticeResponse(inventory,url.pathname,installDir);
    return workshopRequest(request);
  });
  ses.setPermissionRequestHandler((_contents,_permission,answer) => answer(false));
  ses.setPermissionCheckHandler(() => false);
  ses.webRequest.onBeforeRequest((details,answer) => {
    const url = new URL(details.url);
    answer({cancel:url.origin !== origin});
  });
  win = new BrowserWindow({title,icon:path.join(__dirname,"fuoricampo.ico"),width:1280,height:840,minWidth:750,minHeight:540,show:false,
    autoHideMenuBar:false,webPreferences:{preload:path.join(__dirname,"preload.cjs"),
      additionalArguments:["--fuoricampo-version="+app.getVersion()],sandbox:true,contextIsolation:true,nodeIntegration:false,webviewTag:false}});
  ipcMain.on("fuoricampo:inventory", event => {
    event.returnValue = event.sender === win.webContents && event.senderFrame === win.webContents.mainFrame &&
      URL.parse(event.senderFrame.url)?.origin === origin ? inventory : null;
  });
  ipcMain.on("fuoricampo:initial-language", event => {
    event.returnValue = event.sender === win.webContents && event.senderFrame === win.webContents.mainFrame &&
      URL.parse(event.senderFrame.url)?.origin === origin ? code : "fr";
  });
  installMenus(win,{Menu,ipcMain},origin,preferences);
  win.webContents.on("will-navigate",event => { if (URL.parse(event.url)?.origin !== origin) event.preventDefault(); });
  win.webContents.setWindowOpenHandler(({url}) => {
    const link = new URL(url);
    const match = /^\/api\/exports\/([a-f0-9-]{36})$/.exec(link.pathname);
    const notice = link.origin === origin && noticeFor(inventory,link.pathname,installDir);
    if (notice) {
      const reader = new BrowserWindow({parent:win, title:path.basename(notice), width:900, height:680,
        autoHideMenuBar:true, webPreferences:{sandbox:true, contextIsolation:true, nodeIntegration:false, javascript:false}});
      reader.removeMenu();
      reader.webContents.on("will-navigate", event => event.preventDefault());
      reader.webContents.setWindowOpenHandler(() => ({action:"deny"}));
      reader.loadURL(origin + link.pathname + link.hash).catch(error => dialog.showErrorBox(title,error.message));
    } else if (link.protocol === "https:" && inventory.components.some(item => URL.parse(item.source)?.href === link.href)) {
      shell.openExternal(link.href).catch(error => dialog.showErrorBox(title,error.message));
    } else if (link.origin === origin && match) {
      workshop.outputFile(match[1]).then(file => shell.openPath(file)).then(error => {
        if (error) dialog.showErrorBox(title,error);
      }).catch(error => dialog.showErrorBox(title,error.message));
    }
    return {action:"deny"};
  });
  win.on("close",closeWindow);
  win.once("ready-to-show",() => win.show());
  let source;
  try {
    const file = JSON.parse(await fs.readFile(lastFile,"utf8"));
    if (typeof file === "string") source = await workshop.openFile(file);
  } catch (error) {
    if (error.code !== "ENOENT" && error.name !== "AbortError") console.warn("Reprise du média",error.message);
  }
  if (!closing && !canClose) await win.loadURL(origin + "/" + (source ? "?video=" + source.id : ""));
}
if (app.requestSingleInstanceLock()) {
  app.on("second-instance",() => {
    if (win && !win.isDestroyed()) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
  });
  app.on("window-all-closed",() => app.quit());
  app.whenReady().then(start).catch(error => { dialog.showErrorBox(title,error.message); app.quit(); });
} else { app.quit(); }
