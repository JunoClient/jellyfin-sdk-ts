import type { EnumValue } from "./Shared";

export interface ChannelFeatures {
  Name?: string;
  Id: string;
  CanSearch: boolean;
  MediaTypes?: ChannelMediaType[];
  ContentTypes?: ChannelMediaContentType[];
  MaxPageSize?: number;
  AutoRefreshLevels?: number;
  DefaultSortFields?: ChannelItemSortField[];
  SupportsSortOrderToggle: boolean;
  SupportsLatestMedia: boolean;
  CanFilter: boolean;
  SupportsContentDownloading: boolean;
}

export const ChannelItemSortField = {
  Name: "Name",
  CommunityRating: "CommunityRating",
  PremiereDate: "PremiereDate",
  DateCreated: "DateCreated",
  Runtime: "Runtime",
  PlayCount: "PlayCount",
  CommunityPlayCount: "CommunityPlayCount",
} as const;

export type ChannelItemSortField = EnumValue<typeof ChannelItemSortField>;

export const ChannelMediaContentType = {
  Clip: "Clip",
  Podcast: "Podcast",
  Trailer: "Trailer",
  Movie: "Movie",
  Episode: "Episode",
  Song: "Song",
  MovieExtra: "MovieExtra",
  TvExtra: "TvExtra",
} as const;

export type ChannelMediaContentType = EnumValue<typeof ChannelMediaContentType>;

export const ChannelMediaType = {
  Audio: "Audio",
  Video: "Video",
  Photo: "Photo",
} as const;

export type ChannelMediaType = EnumValue<typeof ChannelMediaType>;
