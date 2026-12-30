import type { NameGuidPair } from "./ItemsModels";
import type { NameValuePair } from "./SystemModels";

export interface QueryFilters {
  Genres?: NameGuidPair[] | null;
  Tags?: string[] | null;
  AudioLanguages?: NameValuePair[] | null;
  SubtitleLanguages?: NameValuePair[] | null;
}
