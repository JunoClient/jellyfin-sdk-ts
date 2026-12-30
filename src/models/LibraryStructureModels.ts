import type { EnumValue } from "./Shared";

import type { ImageType } from "./ImageModels";

export const RefreshStatus = {
  Idle: "Idle",
  Active: "Active",
  Cancelling: "Cancelling",
} as const;

export type RefreshStatus = EnumValue<typeof RefreshStatus>;

export interface VirtualFolderInfo {
  Name?: string;
  Locations?: string[];
  CollectionType?: CollectionTypeOptions;
  LibraryOptions?: LibraryOptions | null;
  ItemId?: string;
  PrimaryImageItemId?: string;
  RefreshProgress?: number | null;
  RefreshStatus?: string;
}

export const CollectionTypeOptions = {
  Movies: "movies",
  TvShows: "tvshows",
  Music: "music",
  MusicVideos: "musicvideos",
  HomeVideos: "homevideos",
  BoxSets: "boxsets",
  Books: "books",
  Mixed: "mixed",
} as const;

export type CollectionTypeOptions = EnumValue<typeof CollectionTypeOptions>;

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

export const EmbeddedSubtitleOptions = {
  AllowAll: "AllowAll",
  AllowText: "AllowText",
  AllowImage: "AllowImage",
  AllowNone: "AllowNone",
} as const;

export type EmbeddedSubtitleOptions = EnumValue<typeof EmbeddedSubtitleOptions>;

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
