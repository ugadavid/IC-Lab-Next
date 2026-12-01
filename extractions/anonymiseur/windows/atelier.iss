[Setup]
AppId=ICLab.AtelierAnonymisation
AppName=Fuoricampo
AppVersion={#AtelierVersion}
AppPublisher=IC-Lab
DefaultDirName={localappdata}\Programs\AtelierAnonymisation
DefaultGroupName=Fuoricampo
UsePreviousGroup=no
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
UninstallDisplayIcon={app}\Atelier.exe
OutputDir={#Output}
OutputBaseFilename=Fuoricampo-{#AtelierVersion}-Setup-x64
Compression=lzma2/fast
SolidCompression=yes
WizardStyle=modern
DisableWelcomePage=no
SetupIconFile=habillage\fuoricampo.ico
WizardImageFile=habillage\accueil.png
WizardSmallImageFile=habillage\entete.png
VersionInfoProductName=Fuoricampo
VersionInfoVersion={#AtelierVersion}.0
VersionInfoDescription=Installation de Fuoricampo
CloseApplications=yes
CreateUninstallRegKey=IntegrateWithWindows

ShowLanguageDialog=yes
LanguageDetectionMethod=none
UsePreviousLanguage=yes

[Languages]
Name: "fr"; MessagesFile: "compiler:Languages\French.isl"

Name: "es"; MessagesFile: "compiler:Languages\Spanish.isl"
Name: "it"; MessagesFile: "compiler:Languages\Italian.isl"
Name: "pt"; MessagesFile: "compiler:Languages\Portuguese.isl"
Name: "ro"; MessagesFile: "Romanian.isl"

[LangOptions]
pt.LanguageName=Português

[Messages]
fr.WelcomeLabel1=Bienvenue dans Fuoricampo
fr.WelcomeLabel2=Cet assistant installe votre atelier de montage et d’anonymisation vidéo.
fr.FinishedHeadingLabel=Fuoricampo est installé
fr.FinishedLabel=Votre atelier est prêt.
es.WelcomeLabel1=Bienvenido a Fuoricampo
es.WelcomeLabel2=Este asistente instala el taller de edición y anonimización de vídeo.
es.FinishedHeadingLabel=Fuoricampo está instalado
es.FinishedLabel=El taller está listo.
it.WelcomeLabel1=Benvenuti in Fuoricampo
it.WelcomeLabel2=Questa procedura installa il laboratorio di montaggio e anonimizzazione video.
it.FinishedHeadingLabel=Fuoricampo è installato
it.FinishedLabel=Il laboratorio è pronto.
pt.WelcomeLabel1=Bem-vindo ao Fuoricampo
pt.WelcomeLabel2=Este assistente instala a oficina de montagem e anonimização de vídeo.
pt.FinishedHeadingLabel=O Fuoricampo está instalado
pt.FinishedLabel=A sua oficina está pronta.
ro.WelcomeLabel1=Bun venit în Fuoricampo
ro.WelcomeLabel2=Acest asistent instalează atelierul de montaj și anonimizare video.
ro.FinishedHeadingLabel=Fuoricampo a fost instalat
ro.FinishedLabel=Atelierul este pregătit.
fr.FinishedLabelNoIcons=Votre atelier est prêt.
es.FinishedLabelNoIcons=El taller está listo.
it.FinishedLabelNoIcons=Il laboratorio è pronto.
pt.FinishedLabelNoIcons=A sua oficina está pronta.
ro.FinishedLabelNoIcons=Atelierul este pregătit.

[CustomMessages]
fr.ShortcutConflict=Un autre raccourci utilise déjà ce nom : %1
es.ShortcutConflict=Otro acceso directo ya utiliza este nombre: %1
it.ShortcutConflict=Un altro collegamento usa già questo nome: %1
pt.ShortcutConflict=Outro atalho já utiliza este nome: %1
ro.ShortcutConflict=O altă comandă rapidă folosește deja acest nume: %1
fr.OpenApp=Ouvrir Fuoricampo
es.OpenApp=Abrir Fuoricampo
it.OpenApp=Apri Fuoricampo
pt.OpenApp=Abrir o Fuoricampo
ro.OpenApp=Deschide Fuoricampo

[Files]
Source: "{#Stage}\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{autoprograms}\Fuoricampo"; Filename: "{app}\Atelier.exe"; WorkingDir: "{app}"; IconFilename: "{app}\Atelier.exe"; IconIndex: 0; AppUserModelID: "ICLab.AtelierAnonymisation"; Check: IntegrateWithWindows
Name: "{app}\Fuoricampo"; Filename: "{app}\Atelier.exe"; WorkingDir: "{app}"; IconFilename: "{app}\Atelier.exe"; IconIndex: 0; AppUserModelID: "ICLab.AtelierAnonymisation"

[Run]
Filename: "{app}\Atelier.exe"; Description: "{cm:OpenApp}"; Flags: postinstall nowait skipifsilent

[Code]
procedure InitializeWizard;
begin
  WizardForm.WelcomeLabel1.Font.Color := $00383F15;
  WizardForm.FinishedHeadingLabel.Font.Color := $00383F15;
  WizardForm.PageNameLabel.Font.Color := $00383F15;
end;

function IntegrateWithWindows: Boolean;
begin
  { La recette isolée conserve le raccourci du dossier installé et évite les écritures dans le compte réel. }
  Result := ExpandConstant('{param:IntegrationWindows|oui}') <> 'non';
end;

function TargetsAtelier(const LinkPath: String): Boolean;
var
  Shell, Shortcut: Variant;
  Target: String;
begin
  Result := False;
  try
    Shell := CreateOleObject('WScript.Shell');
    Shortcut := Shell.CreateShortcut(LinkPath);
    Target := Shortcut.TargetPath;
    Result := CompareText(Target, ExpandConstant('{app}\Atelier.exe')) = 0;
  except
    Log('Cannot identify shortcut: ' + LinkPath);
  end;
end;

function PrepareToInstall(var NeedsRestart: Boolean): String;
var
  AppLink, StartLink: String;
begin
  Result := '';
  AppLink := ExpandConstant('{app}\Fuoricampo.lnk');
  StartLink := ExpandConstant('{autoprograms}\Fuoricampo.lnk');
  if FileExists(AppLink) and not TargetsAtelier(AppLink) then
    Result := AppLink
  else if IntegrateWithWindows and FileExists(StartLink) and not TargetsAtelier(StartLink) then
    Result := StartLink;
  if Result <> '' then
    Result := FmtMessage(CustomMessage('ShortcutConflict'), [Result]);
end;

procedure MigrateShortcut(const Folder: String);
var
  Previous, Destination: String;
begin
  Previous := AddBackslash(Folder) + 'Atelier d’anonymisation.lnk';
  if not FileExists(Previous) then Exit;
  if not TargetsAtelier(Previous) then Exit;
  Destination := AddBackslash(Folder) + 'Fuoricampo.lnk';
  if FileExists(Destination) then begin
    { Deux liens existent déjà. Conserver une copie avant de retirer le doublon. }
    if not TargetsAtelier(Destination) then Exit;
    Destination := Previous + '.bak';
    while FileExists(Destination) do Destination := Destination + '.bak';
  end;
  if not RenameFile(Previous, Destination) then
    RaiseException('Cannot rename shortcut: ' + Previous);
end;

procedure CurStepChanged(CurStep: TSetupStep);
var
  Profile: String;
begin
  if CurStep = ssInstall then begin
    MigrateShortcut(ExpandConstant('{app}'));
    if IntegrateWithWindows then MigrateShortcut(ExpandConstant('{autoprograms}'));
  end;
  if CurStep = ssPostInstall then begin
    Profile := ExpandConstant('{localappdata}\IC-Lab\Anonymiseur\profil-windows');
    if not IntegrateWithWindows then
      Profile := ExpandConstant('{param:ProfilRecette|{app}\profil-recette}');
    if not ForceDirectories(Profile) or not SaveStringToFile(Profile + '\langue.txt', ActiveLanguage, False) then
      RaiseException(SetupMessage(msgErrorCreatingDir));
  end;
end;
