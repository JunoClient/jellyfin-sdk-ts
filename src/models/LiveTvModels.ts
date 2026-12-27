import type { NameIdPair } from "./Shared";

import type { ImageType } from "./ImageModels";
import type {
  BaseItemDto,
  DayOfWeek,
  ItemFields,
  ItemSortBy,
  SortOrder,
} from "./ItemsModels";
import type { NameValuePair } from "./SystemModels";

export interface ChannelMappingOptionsDto {
  TunerChannels: TunerChannelMapping[];
  ProviderChannels: NameIdPair[];
  Mappings?: NameValuePair[];
  ProviderName?: string | null;
}

export interface ListingsProviderInfo {
  Id?: string | null;
  Type?: string | null;
  Username?: string | null;
  Password?: string | null;
  ListingsId?: string | null;
  ZipCode?: string | null;
  Country?: string | null;
  Path?: string | null;
  EnabledTuners?: string[] | null;
  EnableAllTuners?: boolean;
  NewsCategories?: string[] | null;
  SportsCategories?: string[] | null;
  KidsCategories?: string[] | null;
  MovieCategories?: string[] | null;
  ChannelMappings?: NameValuePair[] | null;
  MoviePrefix?: string | null;
  PreferredLanguage?: string | null;
  UserAgent?: string | null;
}

export interface SetChannelMappingDto {
  ProviderId: string;
  TunerChannelId: string;
  ProviderChannelId: string;
}

export interface TunerChannelMapping {
  Name?: string | null;
  ProviderChannelName?: string | null;
  ProviderChannelId?: string | null;
  Id?: string | null;
}

export interface TunerHostInfo {
  Id?: string | null;
  Url?: string | null;
  Type?: string | null;
  DeviceId?: string | null;
  FriendlyName?: string | null;
  ImportFavoritesOnly?: boolean;
  AllowHWTranscoding?: boolean;
  AllowFmp4TranscodingContainer?: boolean;
  AllowStreamSharing?: boolean;
  FallbackMaxStreamingBitrate?: number;
  EnableStreamLooping?: boolean;
  Source?: string | null;
  TunerCount?: number;
  UserAgent?: string | null;
  IgnoreDts?: boolean;
  ReadAtNativeFramerate?: boolean;
}

export interface GetProgramsDto {
  ChannelIds?: string[] | null;
  UserId?: string | null;
  MinStartDate?: string | null;
  HasAired?: boolean | null;
  IsAiring?: boolean | null;
  MaxStartDate?: string | null;
  MinEndDate?: string | null;
  MaxEndDate?: string | null;
  IsMovie?: boolean | null;
  IsSeries?: boolean | null;
  IsNews?: boolean | null;
  IsKids?: boolean | null;
  IsSports?: boolean | null;
  StartIndex?: number | null;
  Limit?: number | null;
  SortBy?: ItemSortBy[] | null;
  SortOrder?: SortOrder[] | null;
  Genres?: string[] | null;
  GenreIds?: string[] | null;
  EnableImages?: boolean | null;
  EnableTotalRecordCount?: boolean;
  ImageTypeLimit?: number | null;
  EnableImageTypes?: ImageType[] | null;
  EnableUserData?: boolean | null;
  SeriesTimerId?: string | null;
  LibrarySeriesId?: string | null;
  Fields?: ItemFields[] | null;
}

export interface GuideInfo {
  StartDate?: string;
  EndDate?: string;
}

export interface LiveTvInfo {
  Services?: LiveTvServiceInfo[];
  IsEnabled?: boolean;
  EnabledUsers?: string[];
}

export interface LiveTvServiceInfo {
  Name?: string | null;
  HomePageUrl?: string | null;
  Status?: LiveTvServiceStatus;
  StatusMessage?: string | null;
  Version?: string | null;
  HasUpdateAvailable?: boolean;
  IsVisible?: boolean;
  Tuners?: string[] | null;
}

export type LiveTvServiceStatus = "Ok" | "Unavailable";

export type DayPattern = "Daily" | "Weekdays" | "Weekends";

export type KeepUntil =
  "UntilDeleted" | "UntilSpaceNeeded" | "UntilWatched" | "UntilDate";

export type RecordingStatus =
  | "New"
  | "InProgress"
  | "Completed"
  | "Cancelled"
  | "ConflictedOk"
  | "ConflictedNotOk"
  | "Error";

export interface SeriesTimerInfoDto {
  Id?: string | null;
  Type?: string | null;
  ServerId?: string | null;
  ExternalId?: string | null;
  ChannelId?: string;
  ExternalChannelId?: string | null;
  ChannelName?: string | null;
  ChannelPrimaryImageTag?: string | null;
  ProgramId?: string | null;
  ExternalProgramId?: string | null;
  Name?: string | null;
  Overview?: string | null;
  StartDate?: string;
  EndDate?: string;
  ServiceName?: string | null;
  Priority?: number;
  PrePaddingSeconds?: number;
  PostPaddingSeconds?: number;
  IsPrePaddingRequired?: boolean;
  ParentBackdropItemId?: string | null;
  ParentBackdropImageTags?: string[] | null;
  IsPostPaddingRequired?: boolean;
  KeepUntil?: KeepUntil;
  RecordAnyTime?: boolean;
  SkipEpisodesInLibrary?: boolean;
  RecordAnyChannel?: boolean;
  KeepUpTo?: number;
  RecordNewOnly?: boolean;
  Days?: DayOfWeek[] | null;
  DayPattern?: DayPattern | null;
  ImageTags?: string | null;
  ParentThumbItemId?: string | null;
  ParentThumbImageTag?: string | null;
  ParentPrimaryImageItemId?: string | null;
  ParentPrimaryImageTag?: string | null;
}

export interface SeriesTimerInfoDtoQueryResult {
  Items?: SeriesTimerInfoDto[];
  TotalRecordCount?: number;
  StartIndex?: number;
}

export interface TimerInfoDto {
  Id?: string | null;
  Type?: string | null;
  ServerId?: string | null;
  ExternalId?: string | null;
  ChannelId?: string;
  ExternalChannelId?: string | null;
  ChannelName?: string | null;
  ChannelPrimaryImageTag?: string | null;
  ProgramId?: string | null;
  ExternalProgramId?: string | null;
  Name?: string | null;
  Overview?: string | null;
  StartDate?: string;
  EndDate?: string;
  ServiceName?: string | null;
  Priority?: number;
  PrePaddingSeconds?: number;
  PostPaddingSeconds?: number;
  IsPrePaddingRequired?: boolean;
  ParentBackdropItemId?: string | null;
  ParentBackdropImageTags?: string[] | null;
  IsPostPaddingRequired?: boolean;
  KeepUntil?: KeepUntil;
  Status?: RecordingStatus;
  SeriesTimerId?: string | null;
  ExternalSeriesTimerId?: string | null;
  RunTimeTicks?: number | null;
  ProgramInfo?: BaseItemDto | null;
}

export interface TimerInfoDtoQueryResult {
  Items?: TimerInfoDto[];
  TotalRecordCount?: number;
  StartIndex?: number;
}
