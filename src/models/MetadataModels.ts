import type {
  CountryInfo,
  CultureDto,
  ParentalRating,
} from "./LocalizationModels";
import type { NameValuePair } from "./SystemModels";

export interface AlbumInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
  AlbumArtists?: Array<string>;
  ArtistProviderIds?: Record<string, string>;
  SongInfos?: Array<SongInfo>;
}

export interface AlbumInfoRemoteSearchQuery {
  SearchInfo?: AlbumInfo | null;
  ItemId?: string;
  SearchProviderName?: string | null;
  IncludeDisabledProviders?: boolean;
}

export interface ArtistInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
  SongInfos?: Array<SongInfo>;
}

export interface ArtistInfoRemoteSearchQuery {
  SearchInfo?: ArtistInfo | null;
  ItemId?: string;
  SearchProviderName?: string | null;
  IncludeDisabledProviders?: boolean;
}

export interface BookInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
  SeriesName?: string | null;
}

export interface BookInfoRemoteSearchQuery {
  SearchInfo?: BookInfo | null;
  ItemId?: string;
  SearchProviderName?: string | null;
  IncludeDisabledProviders?: boolean;
}

export interface BoxSetInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
}

export interface BoxSetInfoRemoteSearchQuery {
  SearchInfo?: BoxSetInfo | null;
  ItemId?: string;
  SearchProviderName?: string | null;
  IncludeDisabledProviders?: boolean;
}

export interface ExternalIdInfo {
  Name?: string;
  Key?: string;
  Type?:
    | "Album"
    | "AlbumArtist"
    | "Artist"
    | "BoxSet"
    | "Episode"
    | "Movie"
    | "OtherArtist"
    | "Person"
    | "ReleaseGroup"
    | "Season"
    | "Series"
    | "Track"
    | "Book"
    | "Recording"
    | null;
}

export type ExternalIdMediaType =
  | "Album"
  | "AlbumArtist"
  | "Artist"
  | "BoxSet"
  | "Episode"
  | "Movie"
  | "OtherArtist"
  | "Person"
  | "ReleaseGroup"
  | "Season"
  | "Series"
  | "Track"
  | "Book"
  | "Recording";

export interface MetadataEditorInfo {
  ParentalRatingOptions?: Array<ParentalRating>;
  Countries?: Array<CountryInfo>;
  Cultures?: Array<CultureDto>;
  ExternalIdInfos?: Array<ExternalIdInfo>;
  ContentType?:
    | "unknown"
    | "movies"
    | "tvshows"
    | "music"
    | "musicvideos"
    | "trailers"
    | "homevideos"
    | "boxsets"
    | "books"
    | "photos"
    | "livetv"
    | "playlists"
    | "folders"
    | null;
  ContentTypeOptions?: Array<NameValuePair>;
}

export interface MovieInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
}

export interface MovieInfoRemoteSearchQuery {
  SearchInfo?: MovieInfo | null;
  ItemId?: string;
  SearchProviderName?: string | null;
  IncludeDisabledProviders?: boolean;
}

export interface MusicVideoInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
  Artists?: Array<string> | null;
}

export interface MusicVideoInfoRemoteSearchQuery {
  SearchInfo?: MusicVideoInfo | null;
  ItemId?: string;
  SearchProviderName?: string | null;
  IncludeDisabledProviders?: boolean;
}

export interface PersonLookupInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
}

export interface PersonLookupInfoRemoteSearchQuery {
  SearchInfo?: PersonLookupInfo | null;
  ItemId?: string;
  SearchProviderName?: string | null;
  IncludeDisabledProviders?: boolean;
}

export interface RemoteSearchResult {
  Name?: string | null;
  ProviderIds?: Record<string, string>;
  ProductionYear?: number | null;
  IndexNumber?: number | null;
  IndexNumberEnd?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  ImageUrl?: string | null;
  SearchProviderName?: string | null;
  Overview?: string | null;
  AlbumArtist?: RemoteSearchResult | null;
  Artists?: Array<RemoteSearchResult>;
}

export interface SeriesInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
}

export interface SeriesInfoRemoteSearchQuery {
  SearchInfo?: SeriesInfo | null;
  ItemId?: string;
  SearchProviderName?: string | null;
  IncludeDisabledProviders?: boolean;
}

export interface SongInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
  AlbumArtists?: Array<string> | null;
  Album?: string | null;
  Artists?: Array<string> | null;
}

export interface TrailerInfo {
  Name?: string | null;
  OriginalTitle?: string | null;
  Path?: string | null;
  MetadataLanguage?: string | null;
  MetadataCountryCode?: string | null;
  ProviderIds?: Record<string, string | null> | null;
  Year?: number | null;
  IndexNumber?: number | null;
  ParentIndexNumber?: number | null;
  PremiereDate?: string | null;
  IsAutomated?: boolean;
}

export interface TrailerInfoRemoteSearchQuery {
  SearchInfo?: TrailerInfo | null;
  ItemId?: string;
  SearchProviderName?: string | null;
  IncludeDisabledProviders?: boolean;
}
