import type { ImageType } from "./ImageModels";

export interface ImageProviderInfo {
  Name?: string;
  SupportedImages?: Array<ImageType>;
}

export type RatingType = "Score" | "Likes";

export interface RemoteImageInfo {
  ProviderName?: string | null;
  Url?: string | null;
  ThumbnailUrl?: string | null;
  Height?: number | null;
  Width?: number | null;
  CommunityRating?: number | null;
  VoteCount?: number | null;
  Language?: string | null;
  Type?: ImageType;
  RatingType?: RatingType;
}

export interface RemoteImageResult {
  Images?: Array<RemoteImageInfo> | null;
  TotalRecordCount?: number;
  Providers?: Array<string> | null;
}
