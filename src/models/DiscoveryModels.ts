import type { ImageType } from "./ImageModels";
import type {
  BaseItemDto,
  BaseItemKind,
  ItemFields,
  ItemSortBy,
  MediaType,
  NameGuidPair,
  SortOrder,
} from "./ItemsModels";
import type { NameValuePair } from "./SystemModels";

export interface QueryFilters {
  Genres?: NameGuidPair[] | null;
  Tags?: string[] | null;
  AudioLanguages?: NameValuePair[] | null;
  SubtitleLanguages?: NameValuePair[] | null;
}

export interface SearchHint {
  ItemId?: string;
  Id?: string;
  Name?: string;
  MatchedTerm?: string | null;
  IndexNumber?: number | null;
  ProductionYear?: number | null;
  ParentIndexNumber?: number | null;
  PrimaryImageTag?: string | null;
  ThumbImageTag?: string | null;
  ThumbImageItemId?: string | null;
  BackdropImageTag?: string | null;
  BackdropImageItemId?: string | null;
  Type?: BaseItemKind;
  IsFolder?: boolean | null;
  RunTimeTicks?: number | null;
  MediaType?: MediaType;
  StartDate?: string | null;
  EndDate?: string | null;
  Series?: string | null;
  Status?: string | null;
  Album?: string | null;
  AlbumId?: string | null;
  AlbumArtist?: string | null;
  Artists?: string[];
  SongCount?: number | null;
  EpisodeCount?: number | null;
  ChannelId?: string | null;
  ChannelName?: string | null;
  PrimaryImageAspectRatio?: number | null;
}

export interface SearchHintResult {
  SearchHints?: SearchHint[];
  TotalRecordCount?: number;
}

export interface RecommendationDto {
  Items?: BaseItemDto[] | null;
  RecommendationType?: RecommendationType;
  BaselineItemName?: string | null;
  CategoryId?: string;
}

export type RecommendationType =
  | "SimilarToRecentlyPlayed"
  | "SimilarToLikedItem"
  | "HasDirectorFromRecentlyPlayed"
  | "HasActorFromRecentlyPlayed"
  | "HasLikedDirector"
  | "HasLikedActor";

export interface CollectionCreationResult {
  Id?: string;
}

export interface CreatePlaylistDto {
  Name: string;
  Ids?: string[];
  UserId?: string | null;
  MediaType?: MediaType | null;
  Users?: PlaylistUserPermissions[];
  IsPublic?: boolean;
}

export interface PlaylistCreationResult {
  Id?: string;
}

export interface PlaylistDto {
  OpenAccess?: boolean;
  Shares: PlaylistUserPermissions[];
  ItemIds: string[];
}

export interface PlaylistUserPermissions {
  UserId?: string;
  CanEdit?: boolean;
}

export interface UpdatePlaylistDto {
  Name?: string | null;
  Ids?: string[] | null;
  Users?: PlaylistUserPermissions[] | null;
  IsPublic?: boolean | null;
}

export interface UpdatePlaylistUserDto {
  CanEdit?: boolean | null;
}

export interface SpecialViewOptionDto {
  Name?: string | null;
  Id?: string | null;
}

export interface ChannelFeatures {
  Name?: string;
  Id?: string;
  CanSearch?: boolean;
  MediaTypes?: ChannelMediaType[];
  ContentTypes?: ChannelMediaContentType[];
  MaxPageSize?: number | null;
  AutoRefreshLevels?: number | null;
  DefaultSortFields?: ChannelItemSortField[];
  SupportsSortOrderToggle?: boolean;
  SupportsLatestMedia?: boolean;
  CanFilter?: boolean;
  SupportsContentDownloading?: boolean;
}

export type ChannelItemSortField =
  | "Name"
  | "CommunityRating"
  | "PremiereDate"
  | "DateCreated"
  | "Runtime"
  | "PlayCount"
  | "CommunityPlayCount";
export type ChannelMediaContentType =
  | "Clip"
  | "Podcast"
  | "Trailer"
  | "Movie"
  | "Episode"
  | "Song"
  | "MovieExtra"
  | "TvExtra";
export type ChannelMediaType = "Audio" | "Video" | "Photo";

export interface CatalogQueryParameters {
  startIndex?: number;
  limit?: number;
  searchTerm?: string;
  parentId?: string;
  fields?: ItemFields[];
  excludeItemTypes?: BaseItemKind[];
  includeItemTypes?: BaseItemKind[];
  isFavorite?: boolean;
  imageTypeLimit?: number;
  enableImageTypes?: ImageType[];
  userId?: string;
  nameStartsWithOrGreater?: string;
  nameStartsWith?: string;
  nameLessThan?: string;
  sortBy?: ItemSortBy[];
  sortOrder?: SortOrder[];
  enableImages?: boolean;
  enableTotalRecordCount?: boolean;
  enableUserData?: boolean;
  recursive?: boolean;
  mediaTypes?: MediaType[];
  excludePersonTypes?: string[];
  personTypes?: string[];
  appearsInItemId?: string;
}
