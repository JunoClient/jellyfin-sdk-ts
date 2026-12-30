import type { EnumValue } from "./Shared";

import type { SessionInfoDto } from "./SessionModels";

export interface UserDto {
  Name: string;
  ServerId: string;
  ServerName?: string | null;
  Id: string;
  PrimaryImageTag?: string | null;
  HasPassword?: boolean | null;
  HasConfiguredPassword?: boolean | null;
  HasConfiguredEasyPassword?: boolean | null;
  EnableAutoLogin?: boolean | null;
  LastLoginDate?: string | null;
  LastActivityDate?: string | null;
  Configuration: UserConfiguration;
  Policy: UserPolicy;
  PrimaryImageAspectRatio?: number | null;
}

export interface UpdateUserParameters {
  Id: string;
  Name: string;
  Configuration?: UserConfiguration;
}

export interface AuthenticationResult {
  User: UserDto;
  SessionInfo: SessionInfoDto;
  AccessToken: string;
  ServerId: string;
}

export const ForgotPasswordAction = {
  ContactAdmin: "ContactAdmin",
  PinCode: "PinCode",
  InNetworkRequired: "InNetworkRequired",
} as const;

export type ForgotPasswordAction = EnumValue<typeof ForgotPasswordAction>;

export interface ForgotPasswordDto {
  EnteredUsername: string;
}

export interface ForgotPasswordPinDto {
  Pin: string;
}

export interface ForgotPasswordResult {
  Action: ForgotPasswordAction;
  PinFile?: string;
  PinExpirationDate?: string;
}

export interface PinRedeemResult {
  Success: boolean;
  UsersReset: string[];
}

export interface UpdateUserPassword {
  CurrentPassword?: string | null;
  CurrentPw?: string | null;
  NewPw?: string | null;
  ResetPassword?: boolean;
}

export interface UserPolicy {
  IsAdministrator?: boolean;
  IsHidden?: boolean;
  EnableCollectionManagement?: boolean;
  EnableSubtitleManagement?: boolean;
  EnableLyricManagement?: boolean;
  IsDisabled?: boolean;
  MaxParentalRating?: number | null;
  MaxParentalSubRating?: number | null;
  BlockedTags?: string[] | null;
  AllowedTags?: string[] | null;
  EnableUserPreferenceAccess?: boolean;
  AccessSchedules?: AccessSchedule[] | null;
  BlockUnratedItems?: UnratedItem[] | null;
  EnableRemoteControlOfOtherUsers?: boolean;
  EnableSharedDeviceControl?: boolean;
  EnableRemoteAccess?: boolean;
  EnableLiveTvManagement?: boolean;
  EnableLiveTvAccess?: boolean;
  EnableMediaPlayback?: boolean;
  EnableAudioPlaybackTranscoding?: boolean;
  EnableVideoPlaybackTranscoding?: boolean;
  EnablePlaybackRemuxing?: boolean;
  ForceRemoteSourceTranscoding?: boolean;
  EnableContentDeletion?: boolean;
  EnableContentDeletionFromFolders?: string[] | null;
  EnableContentDownloading?: boolean;
  EnableSyncTranscoding?: boolean;
  EnableMediaConversion?: boolean;
  EnabledDevices?: string[] | null;
  EnableAllDevices?: boolean;
  EnabledChannels?: string[] | null;
  EnableAllChannels?: boolean;
  EnabledFolders?: string[] | null;
  EnableAllFolders?: boolean;
  InvalidLoginAttemptCount?: number;
  LoginAttemptsBeforeLockout?: number;
  MaxActiveSessions?: number;
  EnablePublicSharing?: boolean;
  BlockedMediaFolders?: string[] | null;
  BlockedChannels?: string[] | null;
  RemoteClientBitrateLimit?: number;
  AuthenticationProviderId: string;
  PasswordResetProviderId: string;
  SyncPlayAccess?: SyncPlayUserAccessType;
}

export interface UserItemDataDto {
  Rating?: number | null;
  PlayedPercentage?: number | null;
  UnplayedItemCount?: number | null;
  PlaybackPositionTicks?: number;
  PlayCount?: number;
  IsFavorite?: boolean;
  Likes?: boolean | null;
  LastPlayedDate?: string | null;
  Played?: boolean;
  Key: string;
  ItemId?: string;
}

export interface UserConfiguration {
  AudioLanguagePreference?: string | null;
  PlayDefaultAudioTrack?: boolean;
  SubtitleLanguagePreference?: string | null;
  DisplayMissingEpisodes?: boolean;
  GroupedFolders?: string[];
  SubtitleMode?: SubtitlePlaybackMode;
  DisplayCollectionsView?: boolean;
  EnableLocalPassword?: boolean;
  OrderedViews?: string[];
  LatestItemsExcludes?: string[];
  MyMediaExcludes?: string[];
  HidePlayedInLatest?: boolean;
  RememberAudioSelections?: boolean;
  RememberSubtitleSelections?: boolean;
  EnableNextEpisodeAutoPlay?: boolean;
  CastReceiverId?: string | null;
}

export const SubtitlePlaybackMode = {
  Default: "Default",
  Always: "Always",
  OnlyForced: "OnlyForced",
  None: "None",
  Smart: "Smart",
} as const;

export type SubtitlePlaybackMode = EnumValue<typeof SubtitlePlaybackMode>;

export interface AccessSchedule {
  Id?: number;
  UserId?: string;
  DayOfWeek?: DynamicDayOfWeek;
  StartHour?: number;
  EndHour?: number;
}

export const DynamicDayOfWeek = {
  Sunday: "Sunday",
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Everyday: "Everyday",
  Weekday: "Weekday",
  Weekend: "Weekend",
} as const;

export type DynamicDayOfWeek = EnumValue<typeof DynamicDayOfWeek>;

export const UnratedItem = {
  Movie: "Movie",
  Trailer: "Trailer",
  Series: "Series",
  Music: "Music",
  Book: "Book",
  LiveTvChannel: "LiveTvChannel",
  LiveTvProgram: "LiveTvProgram",
  ChannelContent: "ChannelContent",
  Other: "Other",
} as const;

export type UnratedItem = EnumValue<typeof UnratedItem>;

export const SyncPlayUserAccessType = {
  CreateAndJoinGroups: "CreateAndJoinGroups",
  JoinGroups: "JoinGroups",
  None: "None",
} as const;

export type SyncPlayUserAccessType = EnumValue<typeof SyncPlayUserAccessType>;
