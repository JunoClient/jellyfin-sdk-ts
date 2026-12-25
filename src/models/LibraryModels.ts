import type { ItemFields } from "./ItemsModels";

export interface GetSimilarItemsParameters {
  excludeArtistIds?: string[];
  userId?: string;
  limit?: number;
  fields?: ItemFields[];
}
