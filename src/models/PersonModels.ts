import type { ItemQueryParameters } from "./ItemQueryModels";
import type { ItemFilter } from "./ItemsModels";

export interface GetPersonsParameters extends ItemQueryParameters {
  searchTerm?: string;
  nameStartsWith?: string;
  nameLessThan?: string;
  nameStartsWithOrGreater?: string;
  filters?: ItemFilter[];
  isFavorite?: boolean;
  enableUserData?: boolean;
  excludePersonTypes?: string[];
  personTypes?: string[];
  appearsInItemId?: string;
}
