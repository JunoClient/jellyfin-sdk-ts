export interface AuthenticationInfo {
  Id: number;
  AccessToken?: string;
  DeviceId?: string;
  AppName?: string;
  AppVersion?: string;
  DeviceName?: string;
  UserId: string;
  IsActive: boolean;
  DateCreated: string;
  DateRevoked?: string;
  DateLastActivity?: string;
  UserName?: string;
}
