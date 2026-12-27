export interface BasePluginConfiguration {}

export interface ConfigurationPageInfo {
  Name?: string;
  EnableInMainMenu?: boolean;
  MenuSection?: string | null;
  MenuIcon?: string | null;
  DisplayName?: string | null;
  PluginId?: string | null;
}

export interface PluginInfo {
  Name?: string;
  Version?: string;
  ConfigurationFileName?: string | null;
  Description?: string;
  Id?: string;
  CanUninstall?: boolean;
  HasImage?: boolean;
  Status?: PluginStatus;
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
