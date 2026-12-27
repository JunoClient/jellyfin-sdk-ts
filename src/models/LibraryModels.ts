import type { ImageType } from "./ImageModels";
import type { ItemFields } from "./ItemsModels";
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
  Name?: string | null;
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
  Type?: string | null;
  MetadataFetchers: LibraryOptionInfoDto[];
  ImageFetchers: LibraryOptionInfoDto[];
  SimilarItemProviders: LibraryOptionInfoDto[];
  SupportedImageTypes: ImageType[];
  DefaultImageOptions: ImageOption[];
}

export interface MediaUpdateInfoDto {
  Updates: MediaUpdateInfoPathDto[];
}

export interface MediaUpdateInfoPathDto {
  Path?: string | null;
  UpdateType?: string | null;
}

export type MetadataRefreshMode =
  "None" | "ValidationOnly" | "Default" | "FullRefresh";

export interface GetSimilarItemsParameters {
  excludeArtistIds?: string[];
  userId?: string;
  limit?: number;
  fields?: ItemFields[];
}
