import type { BaseItemKind, MediaType, NameGuidPair } from "./ItemsModels";
import type { NameValuePair } from "./SystemModels";

export interface QueryFilters {
  Genres?: NameGuidPair[] | null;
  Tags?: string[] | null;
  AudioLanguages?: NameValuePair[] | null;
  SubtitleLanguages?: NameValuePair[] | null;
}

export interface SearchHint {
  ItemId?: string;
  Id?: string;
  Name?: string;
  MatchedTerm?: string | null;
  IndexNumber?: number | null;
  ProductionYear?: number | null;
  ParentIndexNumber?: number | null;
  PrimaryImageTag?: string | null;
  ThumbImageTag?: string | null;
  ThumbImageItemId?: string | null;
  BackdropImageTag?: string | null;
  BackdropImageItemId?: string | null;
  Type?: BaseItemKind;
  IsFolder?: boolean | null;
  RunTimeTicks?: number | null;
  MediaType?: MediaType;
  StartDate?: string | null;
  EndDate?: string | null;
  Series?: string | null;
  Status?: string | null;
  Album?: string | null;
  AlbumId?: string | null;
  AlbumArtist?: string | null;
  Artists?: string[];
  SongCount?: number | null;
  EpisodeCount?: number | null;
  ChannelId?: string | null;
  ChannelName?: string | null;
  PrimaryImageAspectRatio?: number | null;
}

export interface SearchHintResult {
  SearchHints?: SearchHint[];
  TotalRecordCount?: number;
}
