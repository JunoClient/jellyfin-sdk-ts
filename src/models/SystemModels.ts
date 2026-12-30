import type { EnumValue, ItemsResponse } from "./Shared";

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
  LocalAddress: string;
  ServerName: string;
  Version: string;
  ProductName: string;
  OperatingSystem: string;
  Id: string;
  StartupWizardCompleted: boolean;
}

export interface SystemInfo extends PublicSystemInfo {
  OperatingSystemDisplayName: string;
  PackageName?: string;
  HasPendingRestart: boolean;
  IsShuttingDown: boolean;
  SupportsLibraryMonitor: boolean;
  WebSocketPortNumber: number;
  CompletedInstallations: InstallationInfo[];
  CanSelfRestart: boolean;
  CanLaunchWebBrowser: boolean;
  ProgramDataPath: string;
  WebPath: string;
  ItemsByNamePath: string;
  CachePath: string;
  LogPath: string;
  InternalMetadataPath: string;
  TranscodingTempPath: string;
  CastReceiverApplications?: CastReceiverApplication[];
  HasUpdateAvailable: boolean;
  EncoderLocation: string;
  SystemArchitecture: string;
}

export interface LogFile {
  DateCreated: string;
  DateModified: string;
  Size: number;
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
  FreeSpace: number;
  UsedSpace: number;
  StorageType?: string;
  DeviceId?: string;
}

export interface LibraryStorageDto {
  Id: string;
  Name: string;
  Folders: FolderStorageDto[];
}

export interface InstallationInfo {
  Guid: string;
  Name?: string;
  Version?: string;
  Changelog?: string;
  SourceUrl?: string;
  Checksum?: string;
  PackageInfo?: PackageInfo;
}

export interface PackageInfo {
  name?: string;
  description?: string;
  overview?: string;
  owner?: string;
  category?: string;
  guid: string;
  versions?: VersionInfo[];
  imageUrl?: string;
}

export interface VersionInfo {
  version?: string;
  VersionNumber?: string;
  changelog?: string;
  targetAbi?: string;
  sourceUrl?: string;
  checksum?: string;
  timestamp?: string;
  repositoryName: string;
  repositoryUrl: string;
}

export interface CastReceiverApplication {
  Id: string;
  Name: string;
}

export const ImageSavingConvention = {
  Legacy: "Legacy",
  Compatible: "Compatible",
} as const;

export type ImageSavingConvention = EnumValue<typeof ImageSavingConvention>;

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

export const ImageResolution = {
  MatchSource: "MatchSource",
  P144: "P144",
  P240: "P240",
  P360: "P360",
  P480: "P480",
  P720: "P720",
  P1080: "P1080",
  P1440: "P1440",
  P2160: "P2160",
} as const;

export type ImageResolution = EnumValue<typeof ImageResolution>;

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

export const TrickplayScanBehavior = {
  Blocking: "Blocking",
  NonBlocking: "NonBlocking",
} as const;

export type TrickplayScanBehavior = EnumValue<typeof TrickplayScanBehavior>;

export const ProcessPriorityClass = {
  Normal: "Normal",
  Idle: "Idle",
  High: "High",
  RealTime: "RealTime",
  BelowNormal: "BelowNormal",
  AboveNormal: "AboveNormal",
} as const;

export type ProcessPriorityClass = EnumValue<typeof ProcessPriorityClass>;

export interface ActivityLogEntry {
  Id: number;
  Name?: string;
  Overview?: string;
  ShortOverview?: string;
  Type?: string;
  ItemId?: string;
  Date: string;
  UserId: string;
  UserPrimaryImageTag?: string;
  Severity: LogLevel;
}

export type ActivityLogEntryQueryResult = ItemsResponse<ActivityLogEntry>;

export const ActivityLogSortBy = {
  Name: "Name",
  Overiew: "Overiew",
  ShortOverview: "ShortOverview",
  Type: "Type",
  DateCreated: "DateCreated",
  Username: "Username",
  LogSeverity: "LogSeverity",
} as const;

export type ActivityLogSortBy = EnumValue<typeof ActivityLogSortBy>;

export interface ClientLogDocumentResponseDto {
  FileName?: string;
}

export interface EndPointInfo {
  IsLocal: boolean;
  IsInNetwork?: boolean;
}

export const LogLevel = {
  Trace: "Trace",
  Debug: "Debug",
  Information: "Information",
  Warning: "Warning",
  Error: "Error",
  Critical: "Critical",
  None: "None",
} as const;

export type LogLevel = EnumValue<typeof LogLevel>;

export interface UtcTimeResponse {
  RequestReceptionTime: string;
  ResponseTransmissionTime: string;
}
