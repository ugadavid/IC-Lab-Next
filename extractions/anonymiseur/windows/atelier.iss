[Setup]
AppId=ICLab.AtelierAnonymisation
AppName=Fuoricampo
AppVersion={#AtelierVersion}
AppPublisher=IC-Lab
DefaultDirName={localappdata}\Programs\AtelierAnonymisation
DefaultGroupName=Atelier d’anonymisation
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

[Languages]
Name: "fr"; MessagesFile: "compiler:Languages\French.isl"

[Messages]
WelcomeLabel1=Bienvenue dans Fuoricampo
WelcomeLabel2=Cet assistant installe votre atelier de montage et d’anonymisation vidéo sur cet ordinateur.%n%nVous pourrez y flouter un visage, couper ou biper un nom et exporter votre extrait en MP4.
FinishedHeadingLabel=Fuoricampo est installé
FinishedLabel=Vous pouvez ouvrir votre atelier depuis le menu Démarrer avec le raccourci « Atelier d’anonymisation ».
FinishedLabelNoIcons=Votre atelier de montage et d’anonymisation vidéo est prêt.

[Files]
Source: "{#Stage}\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{autoprograms}\Atelier d’anonymisation"; Filename: "{app}\Atelier.exe"; WorkingDir: "{app}"; IconFilename: "{app}\Atelier.exe"; IconIndex: 0; AppUserModelID: "ICLab.AtelierAnonymisation"; Check: IntegrateWithWindows
Name: "{app}\Atelier d’anonymisation"; Filename: "{app}\Atelier.exe"; WorkingDir: "{app}"; IconFilename: "{app}\Atelier.exe"; IconIndex: 0; AppUserModelID: "ICLab.AtelierAnonymisation"

[Run]
Filename: "{app}\Atelier.exe"; Description: "Ouvrir Fuoricampo"; Flags: postinstall nowait skipifsilent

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
