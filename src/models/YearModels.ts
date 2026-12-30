import type { ItemQueryParameters } from "./ItemQueryModels";
import type {
  BaseItemKind,
  ItemSortBy,
  MediaType,
  SortOrder,
} from "./ItemsModels";

export interface GetYearsParameters extends ItemQueryParameters {
  sortOrder?: SortOrder[];
  excludeItemTypes?: BaseItemKind[];
  includeItemTypes?: BaseItemKind[];
  mediaTypes?: MediaType[];
  sortBy?: ItemSortBy[];
  enableUserData?: boolean;
  recursive?: boolean;
}
