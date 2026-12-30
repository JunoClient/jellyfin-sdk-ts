import type { ExternalIdInfo } from "./ItemLookupModels";
import type { CollectionType } from "./ItemsModels";
import type {
  CountryInfo,
  CultureDto,
  ParentalRating,
} from "./LocalizationModels";
import type { NameValuePair } from "./SystemModels";

export interface MetadataEditorInfo {
  ParentalRatingOptions?: Array<ParentalRating>;
  Countries?: Array<CountryInfo>;
  Cultures?: Array<CultureDto>;
  ExternalIdInfos?: Array<ExternalIdInfo>;
  ContentType?: CollectionType | null;
  ContentTypeOptions?: Array<NameValuePair>;
}
