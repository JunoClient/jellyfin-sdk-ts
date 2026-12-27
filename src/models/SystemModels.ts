import type { ItemsResponse } from "./Shared";

export interface SystemStorageDto {
  ProgramDataFolder: FolderStorageDto;
  WebFolder: FolderStorageDto;
  ImageCacheFolder: FolderStorageDto;
  CacheFolder: FolderStorageDto;
  LogFolder: FolderStorageDto;
  InternalMetadataFolder: FolderStorageDto;
  TranscodingTempFolder: FolderStorageDto;
  Libraries: LibraryStorageDto[];
}

export interface PublicSystemInfo {
  LocalAddress?: string | null;
  ServerName?: string | null;
  Version?: string | null;
  ProductName?: string | null;
  OperatingSystem?: string | null;
  Id?: string | null;
  StartupWizardCompleted?: boolean | null;
}

export interface SystemInfo {
  LocalAddress?: string | null;
  ServerName?: string | null;
  Version?: string | null;
  ProductName?: string | null;
  OperatingSystem?: string | null;
  Id?: string | null;
  StartupWizardCompleted?: boolean | null;
  OperatingSystemDisplayName?: string | null;
  PackageName?: string | null;
  HasPendingRestart?: boolean;
  IsShuttingDown?: boolean;
  SupportsLibraryMonitor?: boolean;
  WebSocketPortNumber?: number;
  CompletedInstallations?: InstallationInfo[] | null;
  CanSelfRestart?: boolean;
  CanLaunchWebBrowser?: boolean;
  ProgramDataPath?: string | null;
  WebPath?: string | null;
  ItemsByNamePath?: string | null;
  CachePath?: string | null;
  LogPath?: string | null;
  InternalMetadataPath?: string | null;
  TranscodingTempPath?: string | null;
  CastReceiverApplications?: CastReceiverApplication[] | null;
  HasUpdateAvailable?: boolean;
  EncoderLocation?: string | null;
  SystemArchitecture?: string | null;
}

export interface LogFile {
  DateCreated?: string;
  DateModified?: string;
  Size?: number;
  Name: string;
}

export interface ServerConfiguration {
  LogFileRetentionDays?: number;
  IsStartupWizardCompleted?: boolean;
  CachePath?: string | null;
  PreviousVersion?: string | null;
  PreviousVersionStr?: string | null;
  EnableMetrics?: boolean;
  EnableNormalizedItemByNameIds?: boolean;
  IsPortAuthorized?: boolean;
  QuickConnectAvailable?: boolean;
  EnableCaseSensitiveItemIds?: boolean;
  DisableLiveTvChannelUserDataName?: boolean;
  MetadataPath?: string;
  PreferredMetadataLanguage?: string;
  MetadataCountryCode?: string;
  SortReplaceCharacters?: string[];
  SortRemoveCharacters?: string[];
  SortRemoveWords?: string[];
  MinResumePct?: number;
  MaxResumePct?: number;
  MinResumeDurationSeconds?: number;
  MinAudiobookResume?: number;
  MaxAudiobookResume?: number;
  InactiveSessionThreshold?: number;
  LibraryMonitorDelay?: number;
  LibraryUpdateDuration?: number;
  CacheSize?: number;
  ImageSavingConvention?: ImageSavingConvention;
  MetadataOptions?: MetadataOptions[];
  SkipDeserializationForBasicTypes?: boolean;
  ServerName?: string;
  UICulture?: string;
  SaveMetadataHidden?: boolean;
  ContentTypes?: NameValuePair[];
  RemoteClientBitrateLimit?: number;
  EnableFolderView?: boolean;
  EnableGroupingMoviesIntoCollections?: boolean;
  EnableGroupingShowsIntoCollections?: boolean;
  DisplaySpecialsWithinSeasons?: boolean;
  CodecsUsed?: string[];
  PluginRepositories?: RepositoryInfo[];
  EnableExternalContentInSuggestions?: boolean;
  ImageExtractionTimeoutMs?: number;
  PathSubstitutions?: PathSubstitution[];
  EnableSlowResponseWarning?: boolean;
  SlowResponseThresholdMs?: number;
  CorsHosts?: string[];
  ActivityLogRetentionDays?: number | null;
  LibraryScanFanoutConcurrency?: number;
  LibraryMetadataRefreshConcurrency?: number;
  AllowClientLogUpload?: boolean;
  DummyChapterDuration?: number;
  ChapterImageResolution?: ImageResolution;
  ParallelImageEncodingLimit?: number;
  CastReceiverApplications?: CastReceiverApplication[];
  TrickplayOptions?: TrickplayOptions;
  EnableLegacyAuthorization?: boolean;
}

export interface FolderStorageDto {
  Path: string;
  FreeSpace?: number;
  UsedSpace?: number;
  StorageType?: string | null;
  DeviceId?: string | null;
}

export interface LibraryStorageDto {
  Id: string;
  Name: string;
  Folders: FolderStorageDto[];
}

export interface InstallationInfo {
  Guid?: string;
  Name?: string | null;
  Version?: string | null;
  Changelog?: string | null;
  SourceUrl?: string | null;
  Checksum?: string | null;
  PackageInfo?: PackageInfo | null;
}

export interface PackageInfo {
  name?: string;
  description?: string;
  overview?: string;
  owner?: string;
  category?: string;
  guid?: string;
  versions?: VersionInfo[];
  imageUrl?: string | null;
}

export interface VersionInfo {
  version?: string;
  VersionNumber?: string;
  changelog?: string | null;
  targetAbi?: string | null;
  sourceUrl?: string | null;
  checksum?: string | null;
  timestamp?: string | null;
  repositoryName?: string;
  repositoryUrl?: string;
}

export interface CastReceiverApplication {
  Id: string;
  Name: string;
}

export type ImageSavingConvention = "Legacy" | "Compatible";

export interface MetadataOptions {
  ItemType?: string | null;
  DisabledMetadataSavers?: string[] | null;
  LocalMetadataReaderOrder?: string[] | null;
  DisabledMetadataFetchers?: string[] | null;
  MetadataFetcherOrder?: string[] | null;
  DisabledImageFetchers?: string[] | null;
  ImageFetcherOrder?: string[] | null;
}

export interface NameValuePair {
  Name?: string | null;
  Value?: string | null;
}

export interface RepositoryInfo {
  Name?: string | null;
  Url?: string | null;
  Enabled?: boolean;
}

export interface PathSubstitution {
  From?: string;
  To?: string;
}

export type ImageResolution =
  | "MatchSource"
  | "P144"
  | "P240"
  | "P360"
  | "P480"
  | "P720"
  | "P1080"
  | "P1440"
  | "P2160";

export interface TrickplayOptions {
  EnableHwAcceleration?: boolean;
  EnableHwEncoding?: boolean;
  EnableKeyFrameOnlyExtraction?: boolean;
  ScanBehavior?: TrickplayScanBehavior;
  ProcessPriority?: ProcessPriorityClass;
  Interval?: number;
  WidthResolutions?: number[];
  TileWidth?: number;
  TileHeight?: number;
  Qscale?: number;
  JpegQuality?: number;
  ProcessThreads?: number;
}

export type TrickplayScanBehavior = "Blocking" | "NonBlocking";

export type ProcessPriorityClass =
  "Normal" | "Idle" | "High" | "RealTime" | "BelowNormal" | "AboveNormal";

export interface ActivityLogEntry {
  Id?: number;
  Name?: string;
  Overview?: string | null;
  ShortOverview?: string | null;
  Type?: string;
  ItemId?: string | null;
  Date?: string;
  UserId?: string;
  UserPrimaryImageTag?: string | null;
  Severity?: LogLevel;
}

export interface ActivityLogEntryQueryResult {
  Items?: ActivityLogEntry[];
  TotalRecordCount?: number;
  StartIndex?: number;
}

export type ActivityLogSortBy =
  | "Name"
  | "Overiew"
  | "ShortOverview"
  | "Type"
  | "DateCreated"
  | "Username"
  | "LogSeverity";

export interface ClientLogDocumentResponseDto {
  FileName?: string;
}

export interface EndPointInfo {
  IsLocal?: boolean;
  IsInNetwork?: boolean;
}

export type LogLevel =
  "Trace" | "Debug" | "Information" | "Warning" | "Error" | "Critical" | "None";

export interface UtcTimeResponse {
  RequestReceptionTime?: string;
  ResponseTransmissionTime?: string;
}
