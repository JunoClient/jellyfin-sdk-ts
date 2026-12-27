import type { ImageType } from "./ImageModels";
import type {
  BaseItemKind,
  ItemFields,
  ItemSortBy,
  MediaType,
  SortOrder,
} from "./ItemsModels";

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
