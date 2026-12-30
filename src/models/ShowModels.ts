import type { ImageType } from "./ImageModels";
import type { ItemFields, ItemSortBy } from "./ItemsModels";

export interface GetEpisodesParameters {
  userId?: string;
  fields?: ItemFields[];
  season?: number;
  seasonId?: string;
  isMissing?: boolean;
  adjacentTo?: string;
  startItemId?: string;
  startIndex?: number;
  limit?: number;
  enableImages?: boolean;
  imageTypeLimit?: number;
  enableImageTypes?: ImageType[];
  enableUserData?: boolean;
  sortBy?: ItemSortBy;
}

export interface GetNextUpParameters {
  userId?: string;
  startIndex?: number;
  limit?: number;
  fields?: ItemFields[];
  seriesId?: string;
  parentId?: string;
  enableImages?: boolean;
  imageTypeLimit?: number;
  enableImageTypes?: ImageType[];
  enableUserData?: boolean;
  nextUpDateCutoff?: string;
  enableTotalRecordCount?: boolean;
  enableResumable?: boolean;
  enableRewatching?: boolean;
}

export interface GetSeasonsParameters {
  userId?: string;
  fields?: ItemFields[];
  isSpecialSeason?: boolean;
  isMissing?: boolean;
  adjacentTo?: string;
  enableImages?: boolean;
  imageTypeLimit?: number;
  enableImageTypes?: ImageType[];
  enableUserData?: boolean;
}

export interface GetUpcomingEpisodesParameters {
  userId?: string;
  startIndex?: number;
  limit?: number;
  fields?: ItemFields[];
  parentId?: string;
  enableImages?: boolean;
  imageTypeLimit?: number;
  enableImageTypes?: ImageType[];
  enableUserData?: boolean;
}
