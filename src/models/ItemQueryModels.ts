import type { ImageType } from "./ImageModels";
import type { ItemFields } from "./ItemsModels";

export interface ItemQueryParameters {
  startIndex?: number;
  limit?: number;
  fields?: ItemFields[];
  imageTypeLimit?: number;
  enableImageTypes?: ImageType[];
  parentId?: string;
  userId?: string;
  enableImages?: boolean;
}
