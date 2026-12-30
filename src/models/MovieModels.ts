import type { EnumValue } from "./Shared";

import type { BaseItemDto } from "./ItemsModels";

export interface RecommendationDto {
  Items?: BaseItemDto[] | null;
  RecommendationType?: RecommendationType;
  BaselineItemName?: string | null;
  CategoryId?: string;
}

export const RecommendationType = {
  SimilarToRecentlyPlayed: "SimilarToRecentlyPlayed",
  SimilarToLikedItem: "SimilarToLikedItem",
  HasDirectorFromRecentlyPlayed: "HasDirectorFromRecentlyPlayed",
  HasActorFromRecentlyPlayed: "HasActorFromRecentlyPlayed",
  HasLikedDirector: "HasLikedDirector",
  HasLikedActor: "HasLikedActor",
} as const;

export type RecommendationType = EnumValue<typeof RecommendationType>;
