import type { EnumValue } from "./Shared";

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

export const PluginStatus = {
  Active: "Active",
  Restart: "Restart",
  Deleted: "Deleted",
  Superseded: "Superseded",
  Superceded: "Superceded",
  Malfunctioned: "Malfunctioned",
  NotSupported: "NotSupported",
  Disabled: "Disabled",
} as const;

export type PluginStatus = EnumValue<typeof PluginStatus>;
