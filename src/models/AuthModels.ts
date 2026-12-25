export interface AuthenticationInfo {
  Id?: number;
  AccessToken?: string | null;
  DeviceId?: string | null;
  AppName?: string | null;
  AppVersion?: string | null;
  DeviceName?: string | null;
  UserId?: string;
  IsActive?: boolean;
  DateCreated?: string;
  DateRevoked?: string | null;
  DateLastActivity?: string;
  UserName?: string | null;
}
