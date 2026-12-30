import type { ImageType } from "./ImageModels";

export interface ImageProviderInfo {
  Name?: string;
  SupportedImages?: Array<ImageType>;
}

export type RatingType = "Score" | "Likes";

export interface RemoteImageInfo {
  ProviderName?: string;
  Url?: string;
  ThumbnailUrl?: string;
  Height?: number;
  Width?: number;
  CommunityRating?: number;
  VoteCount?: number;
  Language?: string;
  Type: ImageType;
  RatingType: RatingType;
}

export interface RemoteImageResult {
  Images: Array<RemoteImageInfo>;
  TotalRecordCount: number;
  Providers: Array<string>;
}
