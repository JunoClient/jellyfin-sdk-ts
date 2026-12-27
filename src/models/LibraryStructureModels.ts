import type { ImageType } from "./ImageModels";

export const RefreshStatus = {
  Idle: "Idle",
  Active: "Active",
  Cancelling: "Cancelling",
} as const;

export type RefreshStatus = (typeof RefreshStatus)[keyof typeof RefreshStatus];

export interface VirtualFolderInfo {
  Name?: string | null;
  Locations?: string[] | null;
  CollectionType?: CollectionTypeOptions | null;
  LibraryOptions?: LibraryOptions | null;
  ItemId?: string | null;
  PrimaryImageItemId?: string | null;
  RefreshProgress?: number | null;
  RefreshStatus?: string | null;
}

export type CollectionTypeOptions =
  | "movies"
  | "tvshows"
  | "music"
  | "musicvideos"
  | "homevideos"
  | "boxsets"
  | "books"
  | "mixed";

export interface LibraryOptions {
  Enabled?: boolean;
  EnablePhotos?: boolean;
  EnableRealtimeMonitor?: boolean;
  EnableLUFSScan?: boolean;
  EnableChapterImageExtraction?: boolean;
  ExtractChapterImagesDuringLibraryScan?: boolean;
  EnableTrickplayImageExtraction?: boolean;
  ExtractTrickplayImagesDuringLibraryScan?: boolean;
  PathInfos?: MediaPathInfo[];
  SaveLocalMetadata?: boolean;
  EnableInternetProviders?: boolean;
  EnableAutomaticSeriesGrouping?: boolean;
  EnableEmbeddedTitles?: boolean;
  EnableEmbeddedExtrasTitles?: boolean;
  EnableEmbeddedEpisodeInfos?: boolean;
  AutomaticRefreshIntervalDays?: number;
  PreferredMetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  SeasonZeroDisplayName?: string;
  MetadataSavers?: string[] | null;
  DisabledLocalMetadataReaders?: string[];
  LocalMetadataReaderOrder?: string[] | null;
  DisabledSubtitleFetchers?: string[];
  SubtitleFetcherOrder?: string[];
  DisabledMediaSegmentProviders?: string[];
  MediaSegmentProviderOrder?: string[];
  SkipSubtitlesIfEmbeddedSubtitlesPresent?: boolean;
  SkipSubtitlesIfAudioTrackMatches?: boolean;
  SubtitleDownloadLanguages?: string[] | null;
  RequirePerfectSubtitleMatch?: boolean;
  SaveSubtitlesWithMedia?: boolean;
  SaveLyricsWithMedia?: boolean;
  SaveTrickplayWithMedia?: boolean;
  DisabledLyricFetchers?: string[];
  LyricFetcherOrder?: string[];
  PreferNonstandardArtistsTag?: boolean;
  UseCustomTagDelimiters?: boolean;
  CustomTagDelimiters?: string[];
  DelimiterWhitelist?: string[];
  AutomaticallyAddToCollection?: boolean;
  AllowEmbeddedSubtitles?: EmbeddedSubtitleOptions;
  TypeOptions?: TypeOptions[];
}

export interface MediaPathInfo {
  Path?: string;
}

export type EmbeddedSubtitleOptions =
  "AllowAll" | "AllowText" | "AllowImage" | "AllowNone";

export interface TypeOptions {
  Type?: string | null;
  MetadataFetchers?: string[] | null;
  MetadataFetcherOrder?: string[] | null;
  ImageFetchers?: string[] | null;
  ImageFetcherOrder?: string[] | null;
  ImageOptions?: ImageOption[] | null;
  SimilarItemProviders?: string[] | null;
  SimilarItemProviderOrder?: string[] | null;
}

export interface ImageOption {
  Type?: ImageType;
  Limit?: number;
  MinWidth?: number;
}

export interface AddVirtualFolderDto {
  LibraryOptions?: LibraryOptions | null;
}

export interface MediaPathDto {
  Name: string;
  Path?: string | null;
  PathInfo?: MediaPathInfo | null;
}

export interface UpdateLibraryOptionsDto {
  Id?: string;
  LibraryOptions?: LibraryOptions | null;
}

export interface UpdateMediaPathRequestDto {
  Name: string;
  PathInfo: MediaPathInfo;
}
