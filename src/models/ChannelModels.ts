export interface ChannelFeatures {
  Name?: string;
  Id?: string;
  CanSearch?: boolean;
  MediaTypes?: ChannelMediaType[];
  ContentTypes?: ChannelMediaContentType[];
  MaxPageSize?: number | null;
  AutoRefreshLevels?: number | null;
  DefaultSortFields?: ChannelItemSortField[];
  SupportsSortOrderToggle?: boolean;
  SupportsLatestMedia?: boolean;
  CanFilter?: boolean;
  SupportsContentDownloading?: boolean;
}

export type ChannelItemSortField =
  | "Name"
  | "CommunityRating"
  | "PremiereDate"
  | "DateCreated"
  | "Runtime"
  | "PlayCount"
  | "CommunityPlayCount";

export type ChannelMediaContentType =
  | "Clip"
  | "Podcast"
  | "Trailer"
  | "Movie"
  | "Episode"
  | "Song"
  | "MovieExtra"
  | "TvExtra";

export type ChannelMediaType = "Audio" | "Video" | "Photo";
