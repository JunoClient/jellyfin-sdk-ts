import type { BaseItemDto } from "./ItemsModels";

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
