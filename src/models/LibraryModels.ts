import type { EnumValue, ItemsResponse } from "./Shared";

import type { ImageType } from "./ImageModels";
import type { BaseItemDto, ItemFields } from "./ItemsModels";
import type { ImageOption } from "./LibraryStructureModels";

export interface ItemCounts {
  MovieCount: number;
  SeriesCount: number;
  EpisodeCount: number;
  ArtistCount: number;
  ProgramCount: number;
  TrailerCount: number;
  SongCount: number;
  AlbumCount: number;
  MusicVideoCount: number;
  BoxSetCount: number;
  BookCount: number;
  ItemCount: number;
}

export interface LibraryOptionInfoDto {
  Name?: string;
  DefaultEnabled: boolean;
}

export interface LibraryOptionsResultDto {
  MetadataSavers: LibraryOptionInfoDto[];
  MetadataReaders: LibraryOptionInfoDto[];
  SubtitleFetchers: LibraryOptionInfoDto[];
  LyricFetchers: LibraryOptionInfoDto[];
  MediaSegmentProviders: LibraryOptionInfoDto[];
  TypeOptions: LibraryTypeOptionsDto[];
}

export interface LibraryTypeOptionsDto {
  Type?: string;
  MetadataFetchers: LibraryOptionInfoDto[];
  ImageFetchers: LibraryOptionInfoDto[];
  SimilarItemProviders: LibraryOptionInfoDto[];
  SupportedImageTypes: ImageType[];
  DefaultImageOptions: ImageOption[];
}

export interface MediaUpdateInfoDto {
  Updates?: MediaUpdateInfoPathDto[];
}

export interface MediaUpdateInfoPathDto {
  Path?: string | null;
  UpdateType?: string | null;
}

export const MetadataRefreshMode = {
  None: "None",
  ValidationOnly: "ValidationOnly",
  Default: "Default",
  FullRefresh: "FullRefresh",
} as const;

export type MetadataRefreshMode = EnumValue<typeof MetadataRefreshMode>;

export interface GetSimilarItemsParameters {
  excludeArtistIds?: string[];
  userId?: string;
  limit?: number;
  fields?: ItemFields[];
}

export interface AllThemeMediaResult {
  ThemeVideosResult: ThemeMediaResult;
  ThemeSongsResult: ThemeMediaResult;
  SoundtrackSongsResult: ThemeMediaResult;
}

export interface ThemeMediaResult extends ItemsResponse<BaseItemDto> {
  OwnerId: string;
}
