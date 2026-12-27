export interface QuickConnectDto {
  Secret: string;
}

export interface QuickConnectResult {
  Authenticated?: boolean;
  Secret?: string;
  Code?: string;
  DeviceId?: string;
  DeviceName?: string;
  AppName?: string;
  AppVersion?: string;
  DateAdded?: string;
}
