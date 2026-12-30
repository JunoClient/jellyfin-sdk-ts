import type { BaseItemKind, MediaType } from "./ItemsModels";

export interface SearchHint {
  ItemId: string;
  Id: string;
  Name: string;
  MatchedTerm?: string;
  IndexNumber?: number;
  ProductionYear?: number;
  ParentIndexNumber?: number;
  PrimaryImageTag?: string;
  ThumbImageTag?: string;
  ThumbImageItemId?: string;
  BackdropImageTag?: string;
  BackdropImageItemId?: string;
  Type: BaseItemKind;
  IsFolder?: boolean;
  RunTimeTicks?: number;
  MediaType: MediaType;
  StartDate?: string;
  EndDate?: string;
  Series?: string;
  Status?: string;
  Album?: string;
  AlbumId?: string | null;
  AlbumArtist?: string;
  Artists: string[];
  SongCount?: number;
  EpisodeCount?: number;
  ChannelId?: string | null;
  ChannelName?: string;
  PrimaryImageAspectRatio?: number;
}

export interface SearchHintResult {
  SearchHints: SearchHint[];
  TotalRecordCount: number;
}
