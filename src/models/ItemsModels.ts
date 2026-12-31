import type { EnumValue } from "./Shared";

import type { ImageBlurHashes, ImageType } from "./ImageModels";
import type {
  IsoType,
  MediaSourceInfo,
  MediaStream,
  Video3DFormat,
  VideoType,
} from "./MediaInfoModels";
import type { UserItemDataDto } from "./UserModels";

export interface BaseItemDto {
  Name?: string | null;
  OriginalTitle?: string | null;
  ServerId?: string | null;
  Id: string;
  Etag?: string | null;
  SourceType?: string | null;
  PlaylistItemId?: string | null;
  DateCreated?: string | null;
  DateLastMediaAdded?: string | null;
  ExtraType?: ExtraType | null;
  AirsBeforeSeasonNumber?: number | null;
  AirsAfterSeasonNumber?: number | null;
  AirsBeforeEpisodeNumber?: number | null;
  CanDelete?: boolean | null;
  CanDownload?: boolean | null;
  HasLyrics?: boolean | null;
  HasSubtitles?: boolean | null;
  PreferredMetadataLanguage?: string | null;
  PreferredMetadataCountryCode?: string | null;
  Container?: string | null;
  SortName?: string | null;
  ForcedSortName?: string | null;
  Video3DFormat?: Video3DFormat | null;
  PremiereDate?: string | null;
  ExternalUrls?: ExternalUrl[] | null;
  MediaSources?: MediaSourceInfo[] | null;
  CriticRating?: number | null;
  ProductionLocations?: string[] | null;
  Path?: string | null;
  EnableMediaSourceDisplay?: boolean | null;
  OfficialRating?: string | null;
  CustomRating?: string | null;
  ChannelId?: string | null;
  ChannelName?: string | null;
  Overview?: string | null;
  Taglines?: string[] | null;
  Genres?: string[] | null;
  CommunityRating?: number | null;
  CumulativeRunTimeTicks?: number | null;
  RunTimeTicks?: number | null;
  PlayAccess?: PlayAccess | null;
  AspectRatio?: string | null;
  ProductionYear?: number | null;
  IsPlaceHolder?: boolean | null;
  Number?: string | null;
  ChannelNumber?: string | null;
  IndexNumber?: number | null;
  IndexNumberEnd?: number | null;
  ParentIndexNumber?: number | null;
  RemoteTrailers?: MediaUrl[] | null;
  ProviderIds?: Record<string, string | null> | null;
  IsHD?: boolean | null;
  IsFolder?: boolean | null;
  ParentId?: string | null;
  Type?: BaseItemKind;
  People?: BaseItemPerson[] | null;
  Studios?: NameGuidPair[] | null;
  GenreItems?: NameGuidPair[] | null;
  ParentLogoItemId?: string | null;
  ParentBackdropItemId?: string | null;
  ParentBackdropImageTags?: string[] | null;
  LocalTrailerCount?: number | null;
  UserData?: UserItemDataDto | null;
  RecursiveItemCount?: number | null;
  ChildCount?: number | null;
  SeriesName?: string | null;
  SeriesId?: string | null;
  SeasonId?: string | null;
  SpecialFeatureCount?: number | null;
  DisplayPreferencesId?: string | null;
  Status?: string | null;
  AirTime?: string | null;
  AirDays?: DayOfWeek[] | null;
  Tags?: string[] | null;
  PrimaryImageAspectRatio?: number | null;
  Artists?: string[] | null;
  ArtistItems?: NameGuidPair[] | null;
  Album?: string | null;
  CollectionType?: CollectionType | null;
  DisplayOrder?: string | null;
  AlbumId?: string | null;
  AlbumPrimaryImageTag?: string | null;
  SeriesPrimaryImageTag?: string | null;
  AlbumArtist?: string | null;
  AlbumArtists?: NameGuidPair[] | null;
  SeasonName?: string | null;
  MediaStreams?: MediaStream[] | null;
  VideoType?: VideoType | null;
  PartCount?: number | null;
  MediaSourceCount?: number | null;
  ImageTags?: Record<string, string | null> | null;
  BackdropImageTags?: string[] | null;
  ScreenshotImageTags?: string[] | null;
  ParentLogoImageTag?: string | null;
  ParentArtItemId?: string | null;
  ParentArtImageTag?: string | null;
  SeriesThumbImageTag?: string | null;
  ImageBlurHashes?: ImageBlurHashes | null;
  SeriesStudio?: string | null;
  ParentThumbItemId?: string | null;
  ParentThumbImageTag?: string | null;
  ParentPrimaryImageItemId?: string | null;
  ParentPrimaryImageTag?: string | null;
  Chapters?: ChapterInfo[] | null;
  Trickplay?: Record<string, Record<string, TrickplayInfoDto> | null> | null;
  LocationType?: LocationType | null;
  IsoType?: IsoType | null;
  MediaType?: MediaType;
  EndDate?: string | null;
  LockedFields?: MetadataField[] | null;
  TrailerCount?: number | null;
  MovieCount?: number | null;
  SeriesCount?: number | null;
  ProgramCount?: number | null;
  EpisodeCount?: number | null;
  SongCount?: number | null;
  AlbumCount?: number | null;
  ArtistCount?: number | null;
  MusicVideoCount?: number | null;
  LockData?: boolean | null;
  Width?: number | null;
  Height?: number | null;
  CameraMake?: string | null;
  CameraModel?: string | null;
  Software?: string | null;
  ExposureTime?: number | null;
  FocalLength?: number | null;
  ImageOrientation?: ImageOrientation | null;
  Aperture?: number | null;
  ShutterSpeed?: number | null;
  Latitude?: number | null;
  Longitude?: number | null;
  Altitude?: number | null;
  IsoSpeedRating?: number | null;
  SeriesTimerId?: string | null;
  ProgramId?: string | null;
  ChannelPrimaryImageTag?: string | null;
  StartDate?: string | null;
  CompletionPercentage?: number | null;
  IsRepeat?: boolean | null;
  EpisodeTitle?: string | null;
  ChannelType?: ChannelType | null;
  Audio?: ProgramAudio | null;
  IsMovie?: boolean | null;
  IsSports?: boolean | null;
  IsSeries?: boolean | null;
  IsLive?: boolean | null;
  IsNews?: boolean | null;
  IsKids?: boolean | null;
  IsPremiere?: boolean | null;
  TimerId?: string | null;
  NormalizationGain?: number | null;
  AlbumNormalizationGain?: number | null;
  CurrentProgram?: BaseItemDto | null;
  OriginalLanguage?: string | null;
}

export const MediaType = {
  Unknown: "Unknown",
  Video: "Video",
  Audio: "Audio",
  Photo: "Photo",
  Book: "Book",
} as const;

export type MediaType = EnumValue<typeof MediaType>;

export const ExtraType = {
  Unknown: "Unknown",
  Clip: "Clip",
  Trailer: "Trailer",
  BehindTheScenes: "BehindTheScenes",
  DeletedScene: "DeletedScene",
  Interview: "Interview",
  Scene: "Scene",
  Sample: "Sample",
  ThemeSong: "ThemeSong",
  ThemeVideo: "ThemeVideo",
  Featurette: "Featurette",
  Short: "Short",
} as const;

export type ExtraType = EnumValue<typeof ExtraType>;

export interface ExternalUrl {
  Name?: string | null;
  Url?: string | null;
}

export const PlayAccess = {
  Full: "Full",
  None: "None",
} as const;

export type PlayAccess = EnumValue<typeof PlayAccess>;

export interface MediaUrl {
  Url?: string | null;
  Name?: string | null;
}

export const BaseItemKind = {
  AggregateFolder: "AggregateFolder",
  Audio: "Audio",
  AudioBook: "AudioBook",
  BasePluginFolder: "BasePluginFolder",
  Book: "Book",
  BoxSet: "BoxSet",
  Channel: "Channel",
  ChannelFolderItem: "ChannelFolderItem",
  CollectionFolder: "CollectionFolder",
  Episode: "Episode",
  Folder: "Folder",
  Genre: "Genre",
  ManualPlaylistsFolder: "ManualPlaylistsFolder",
  Movie: "Movie",
  LiveTvChannel: "LiveTvChannel",
  LiveTvProgram: "LiveTvProgram",
  MusicAlbum: "MusicAlbum",
  MusicArtist: "MusicArtist",
  MusicGenre: "MusicGenre",
  MusicVideo: "MusicVideo",
  Person: "Person",
  Photo: "Photo",
  PhotoAlbum: "PhotoAlbum",
  Playlist: "Playlist",
  PlaylistsFolder: "PlaylistsFolder",
  Program: "Program",
  Recording: "Recording",
  Season: "Season",
  Series: "Series",
  Studio: "Studio",
  Trailer: "Trailer",
  TvChannel: "TvChannel",
  TvProgram: "TvProgram",
  UserRootFolder: "UserRootFolder",
  UserView: "UserView",
  Video: "Video",
  Year: "Year",
} as const;

export type BaseItemKind = EnumValue<typeof BaseItemKind>;

export interface BaseItemPerson {
  Name?: string | null;
  Id?: string;
  Role?: string | null;
  Type?: PersonKind;
  PrimaryImageTag?: string | null;
  ImageBlurHashes?: ImageBlurHashes | null;
}

export const PersonKind = {
  Unknown: "Unknown",
  Actor: "Actor",
  Director: "Director",
  Composer: "Composer",
  Writer: "Writer",
  GuestStar: "GuestStar",
  Producer: "Producer",
  Conductor: "Conductor",
  Lyricist: "Lyricist",
  Arranger: "Arranger",
  Engineer: "Engineer",
  Mixer: "Mixer",
  Remixer: "Remixer",
  Creator: "Creator",
  Artist: "Artist",
  AlbumArtist: "AlbumArtist",
  Author: "Author",
  Illustrator: "Illustrator",
  Penciller: "Penciller",
  Inker: "Inker",
  Colorist: "Colorist",
  Letterer: "Letterer",
  CoverArtist: "CoverArtist",
  Editor: "Editor",
  Translator: "Translator",
  Narrator: "Narrator",
} as const;

export type PersonKind = EnumValue<typeof PersonKind>;

export interface NameGuidPair {
  Name?: string | null;
  Id?: string;
}

export const DayOfWeek = {
  Sunday: "Sunday",
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
} as const;

export type DayOfWeek = EnumValue<typeof DayOfWeek>;

export const CollectionType = {
  Unknown: "unknown",
  Movies: "movies",
  TvShows: "tvshows",
  Music: "music",
  MusicVideos: "musicvideos",
  Trailers: "trailers",
  HomeVideos: "homevideos",
  BoxSets: "boxsets",
  Books: "books",
  Photos: "photos",
  LiveTv: "livetv",
  Playlists: "playlists",
  Folders: "folders",
} as const;

export type CollectionType = EnumValue<typeof CollectionType>;

export interface ChapterInfo {
  StartPositionTicks?: number;
  Name?: string | null;
  ImagePath?: string | null;
  ImageDateModified?: string;
  ImageTag?: string | null;
}

export interface TrickplayInfoDto {
  Width?: number;
  Height?: number;
  TileWidth?: number;
  TileHeight?: number;
  ThumbnailCount?: number;
  Interval?: number;
  Bandwidth?: number;
}

export const LocationType = {
  FileSystem: "FileSystem",
  Remote: "Remote",
  Virtual: "Virtual",
  Offline: "Offline",
} as const;

export type LocationType = EnumValue<typeof LocationType>;

export const MetadataField = {
  Cast: "Cast",
  Genres: "Genres",
  ProductionLocations: "ProductionLocations",
  Studios: "Studios",
  Tags: "Tags",
  Name: "Name",
  Overview: "Overview",
  Runtime: "Runtime",
  OfficialRating: "OfficialRating",
} as const;

export type MetadataField = EnumValue<typeof MetadataField>;

export const ImageOrientation = {
  TopLeft: "TopLeft",
  TopRight: "TopRight",
  BottomRight: "BottomRight",
  BottomLeft: "BottomLeft",
  LeftTop: "LeftTop",
  RightTop: "RightTop",
  RightBottom: "RightBottom",
  LeftBottom: "LeftBottom",
} as const;

export type ImageOrientation = EnumValue<typeof ImageOrientation>;

export const ChannelType = {
  TV: "TV",
  Radio: "Radio",
} as const;

export type ChannelType = EnumValue<typeof ChannelType>;

export const ProgramAudio = {
  Mono: "Mono",
  Stereo: "Stereo",
  Dolby: "Dolby",
  DolbyDigital: "DolbyDigital",
  Thx: "Thx",
  Atmos: "Atmos",
} as const;

export type ProgramAudio = EnumValue<typeof ProgramAudio>;

export const SortOrder = {
  Ascending: "Ascending",
  Descending: "Descending",
} as const;

export type SortOrder = EnumValue<typeof SortOrder>;

export const ItemFields = {
  AirTime: "AirTime",
  CanDelete: "CanDelete",
  CanDownload: "CanDownload",
  ChannelInfo: "ChannelInfo",
  Chapters: "Chapters",
  Trickplay: "Trickplay",
  ChildCount: "ChildCount",
  CumulativeRunTimeTicks: "CumulativeRunTimeTicks",
  CustomRating: "CustomRating",
  DateCreated: "DateCreated",
  DateLastMediaAdded: "DateLastMediaAdded",
  DisplayPreferencesId: "DisplayPreferencesId",
  Etag: "Etag",
  ExternalUrls: "ExternalUrls",
  Genres: "Genres",
  ItemCounts: "ItemCounts",
  MediaSourceCount: "MediaSourceCount",
  MediaSources: "MediaSources",
  OriginalTitle: "OriginalTitle",
  Overview: "Overview",
  ParentId: "ParentId",
  Path: "Path",
  People: "People",
  PlayAccess: "PlayAccess",
  ProductionLocations: "ProductionLocations",
  ProviderIds: "ProviderIds",
  PrimaryImageAspectRatio: "PrimaryImageAspectRatio",
  RecursiveItemCount: "RecursiveItemCount",
  Settings: "Settings",
  SeriesStudio: "SeriesStudio",
  SortName: "SortName",
  SpecialEpisodeNumbers: "SpecialEpisodeNumbers",
  Studios: "Studios",
  Taglines: "Taglines",
  Tags: "Tags",
  RemoteTrailers: "RemoteTrailers",
  MediaStreams: "MediaStreams",
  SeasonUserData: "SeasonUserData",
  DateLastRefreshed: "DateLastRefreshed",
  DateLastSaved: "DateLastSaved",
  RefreshState: "RefreshState",
  ChannelImage: "ChannelImage",
  EnableMediaSourceDisplay: "EnableMediaSourceDisplay",
  Width: "Width",
  Height: "Height",
  ExtraIds: "ExtraIds",
  LocalTrailerCount: "LocalTrailerCount",
  IsHD: "IsHD",
  SpecialFeatureCount: "SpecialFeatureCount",
} as const;

export type ItemFields = EnumValue<typeof ItemFields>;

export const ItemFilter = {
  IsFolder: "IsFolder",
  IsNotFolder: "IsNotFolder",
  IsUnplayed: "IsUnplayed",
  IsPlayed: "IsPlayed",
  IsFavorite: "IsFavorite",
  IsResumable: "IsResumable",
  Likes: "Likes",
  Dislikes: "Dislikes",
  IsFavoriteOrLikes: "IsFavoriteOrLikes",
} as const;

export type ItemFilter = EnumValue<typeof ItemFilter>;

export const ItemSortBy = {
  Default: "Default",
  AiredEpisodeOrder: "AiredEpisodeOrder",
  Album: "Album",
  AlbumArtist: "AlbumArtist",
  Artist: "Artist",
  DateCreated: "DateCreated",
  OfficialRating: "OfficialRating",
  DatePlayed: "DatePlayed",
  PremiereDate: "PremiereDate",
  StartDate: "StartDate",
  SortName: "SortName",
  Name: "Name",
  Random: "Random",
  Runtime: "Runtime",
  CommunityRating: "CommunityRating",
  ProductionYear: "ProductionYear",
  PlayCount: "PlayCount",
  CriticRating: "CriticRating",
  IsFolder: "IsFolder",
  IsUnplayed: "IsUnplayed",
  IsPlayed: "IsPlayed",
  SeriesSortName: "SeriesSortName",
  VideoBitRate: "VideoBitRate",
  AirTime: "AirTime",
  Studio: "Studio",
  IsFavoriteOrLiked: "IsFavoriteOrLiked",
  DateLastContentAdded: "DateLastContentAdded",
  SeriesDatePlayed: "SeriesDatePlayed",
  ParentIndexNumber: "ParentIndexNumber",
  IndexNumber: "IndexNumber",
} as const;

export type ItemSortBy = EnumValue<typeof ItemSortBy>;

export const SeriesStatus = {
  Continuing: "Continuing",
  Ended: "Ended",
  Unreleased: "Unreleased",
} as const;

export type SeriesStatus = EnumValue<typeof SeriesStatus>;

export interface GetItemsParameters {
  userId?: string;
  maxOfficialRating?: string;
  hasThemeSong?: boolean;
  hasThemeVideo?: boolean;
  hasSubtitles?: boolean;
  hasSpecialFeature?: boolean;
  hasTrailer?: boolean;
  adjacentTo?: string;
  indexNumber?: number;
  parentIndexNumber?: number;
  hasParentalRating?: boolean;
  isHd?: boolean;
  is4K?: boolean;
  locationTypes?: LocationType[];
  excludeLocationTypes?: LocationType[];
  isMissing?: boolean;
  isUnaired?: boolean;
  minCommunityRating?: number;
  minCriticRating?: number;
  minPremiereDate?: string;
  minDateLastSaved?: string;
  minDateLastSavedForUser?: string;
  maxPremiereDate?: string;
  hasOverview?: boolean;
  hasImdbId?: boolean;
  hasTmdbId?: boolean;
  hasTvdbId?: boolean;
  isMovie?: boolean;
  isSeries?: boolean;
  isNews?: boolean;
  isKids?: boolean;
  isSports?: boolean;
  excludeItemIds?: string[];
  startIndex?: number;
  limit?: number;
  recursive?: boolean;
  searchTerm?: string;
  sortOrder?: SortOrder[];
  parentId?: string;
  fields?: ItemFields[];
  excludeItemTypes?: BaseItemKind[];
  includeItemTypes?: BaseItemKind[];
  filters?: ItemFilter[];
  isFavorite?: boolean;
  mediaTypes?: MediaType[];
  imageTypes?: ImageType[];
  sortBy?: ItemSortBy[];
  isPlayed?: boolean;
  genres?: string[];
  officialRatings?: string[];
  tags?: string[];
  years?: number[];
  enableUserData?: boolean;
  imageTypeLimit?: number;
  enableImageTypes?: ImageType[];
  person?: string;
  personIds?: string[];
  personTypes?: string[];
  studios?: string[];
  artists?: string[];
  excludeArtistIds?: string[];
  artistIds?: string[];
  albumArtistIds?: string[];
  contributingArtistIds?: string[];
  albums?: string[];
  albumIds?: string[];
  ids?: string[];
  videoTypes?: VideoType[];
  minOfficialRating?: string;
  isLocked?: boolean;
  isPlaceHolder?: boolean;
  hasOfficialRating?: boolean;
  collapseBoxSetItems?: boolean;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  is3D?: boolean;
  seriesStatus?: SeriesStatus[];
  nameStartsWithOrGreater?: string;
  nameStartsWith?: string;
  nameLessThan?: string;
  studioIds?: string[];
  genreIds?: string[];
  audioLanguages?: string[];
  subtitleLanguages?: string[];
  enableTotalRecordCount?: boolean;
  enableImages?: boolean;
}

export interface GetLatestMediaParameters {
  userId?: string;
  parentId?: string;
  fields?: ItemFields[];
  includeItemTypes?: BaseItemKind[];
  isPlayed?: boolean;
  enableImages?: boolean;
  imageTypeLimit?: number;
  enableImageTypes?: ImageType[];
  enableUserData?: boolean;
  limit?: number;
  groupItems?: boolean;
}

export interface GetRootFolderParameters {
  userId?: string;
}

export interface GetSimilarItemsParameters {
  excludeArtistIds?: string[];
  userId?: string;
  limit?: number;
  fields?: ItemFields[];
}
