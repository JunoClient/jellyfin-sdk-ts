import type { NameGuidPair } from "./ItemsModels";
import type { NameValuePair } from "./SystemModels";

export interface QueryFilters {
  Genres?: NameGuidPair[];
  Tags?: string[] | null;
  AudioLanguages?: NameValuePair[];
  SubtitleLanguages?: NameValuePair[] | null;
}
