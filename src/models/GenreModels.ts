import type { ItemQueryParameters } from "./ItemQueryModels";
import type { BaseItemKind, ItemSortBy, SortOrder } from "./ItemsModels";

export interface GetGenresParameters extends ItemQueryParameters {
  searchTerm?: string;
  excludeItemTypes?: BaseItemKind[];
  includeItemTypes?: BaseItemKind[];
  isFavorite?: boolean;
  nameStartsWithOrGreater?: string;
  nameStartsWith?: string;
  nameLessThan?: string;
  sortBy?: ItemSortBy[];
  sortOrder?: SortOrder[];
  enableTotalRecordCount?: boolean;
}
