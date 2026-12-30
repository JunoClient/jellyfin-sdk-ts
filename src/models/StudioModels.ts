import type { ItemQueryParameters } from "./ItemQueryModels";
import type { BaseItemKind } from "./ItemsModels";

export interface GetStudiosParameters extends ItemQueryParameters {
  searchTerm?: string;
  excludeItemTypes?: BaseItemKind[];
  includeItemTypes?: BaseItemKind[];
  isFavorite?: boolean;
  enableUserData?: boolean;
  nameStartsWithOrGreater?: string;
  nameStartsWith?: string;
  nameLessThan?: string;
  enableTotalRecordCount?: boolean;
}
