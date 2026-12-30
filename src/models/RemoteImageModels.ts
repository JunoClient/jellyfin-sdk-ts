import type { EnumValue } from "./Shared";

import type { ImageType } from "./ImageModels";

export interface ImageProviderInfo {
  Name?: string;
  SupportedImages?: Array<ImageType>;
}

export const RatingType = {
  Score: "Score",
  Likes: "Likes",
} as const;

export type RatingType = EnumValue<typeof RatingType>;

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
