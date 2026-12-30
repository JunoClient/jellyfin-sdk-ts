export interface BasePluginConfiguration {}

export interface ConfigurationPageInfo {
  Name?: string;
  EnableInMainMenu: boolean;
  MenuSection?: string;
  MenuIcon?: string;
  DisplayName?: string;
  PluginId?: string;
}

export interface PluginInfo {
  Name?: string;
  Version?: string;
  ConfigurationFileName?: string;
  Description?: string;
  Id: string;
  CanUninstall: boolean;
  HasImage: boolean;
  Status: PluginStatus;
}

export type PluginStatus =
  | "Active"
  | "Restart"
  | "Deleted"
  | "Superseded"
  | "Superceded"
  | "Malfunctioned"
  | "NotSupported"
  | "Disabled";
