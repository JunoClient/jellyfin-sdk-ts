import type { ImageType } from "./ImageModels";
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
  Id?: string;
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
  ImageBlurHashes?: {
    Primary?: Record<string, string | null>;
    Art?: Record<string, string | null>;
    Backdrop?: Record<string, string | null>;
    Banner?: Record<string, string | null>;
    Logo?: Record<string, string | null>;
    Thumb?: Record<string, string | null>;
    Disc?: Record<string, string | null>;
    Box?: Record<string, string | null>;
    Screenshot?: Record<string, string | null>;
    Menu?: Record<string, string | null>;
    Chapter?: Record<string, string | null>;
    BoxRear?: Record<string, string | null>;
    Profile?: Record<string, string | null>;
  } | null;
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

export type MediaType = "Unknown" | "Video" | "Audio" | "Photo" | "Book";

export type ExtraType =
  | "Unknown"
  | "Clip"
  | "Trailer"
  | "BehindTheScenes"
  | "DeletedScene"
  | "Interview"
  | "Scene"
  | "Sample"
  | "ThemeSong"
  | "ThemeVideo"
  | "Featurette"
  | "Short";

export interface ExternalUrl {
  Name?: string | null;
  Url?: string | null;
}

export type PlayAccess = "Full" | "None";

export interface MediaUrl {
  Url?: string | null;
  Name?: string | null;
}

export type BaseItemKind =
  | "AggregateFolder"
  | "Audio"
  | "AudioBook"
  | "BasePluginFolder"
  | "Book"
  | "BoxSet"
  | "Channel"
  | "ChannelFolderItem"
  | "CollectionFolder"
  | "Episode"
  | "Folder"
  | "Genre"
  | "ManualPlaylistsFolder"
  | "Movie"
  | "LiveTvChannel"
  | "LiveTvProgram"
  | "MusicAlbum"
  | "MusicArtist"
  | "MusicGenre"
  | "MusicVideo"
  | "Person"
  | "Photo"
  | "PhotoAlbum"
  | "Playlist"
  | "PlaylistsFolder"
  | "Program"
  | "Recording"
  | "Season"
  | "Series"
  | "Studio"
  | "Trailer"
  | "TvChannel"
  | "TvProgram"
  | "UserRootFolder"
  | "UserView"
  | "Video"
  | "Year";

export interface BaseItemPerson {
  Name?: string | null;
  Id?: string;
  Role?: string | null;
  Type?: PersonKind;
  PrimaryImageTag?: string | null;
  ImageBlurHashes?: {
    Primary?: Record<string, string | null>;
    Art?: Record<string, string | null>;
    Backdrop?: Record<string, string | null>;
    Banner?: Record<string, string | null>;
    Logo?: Record<string, string | null>;
    Thumb?: Record<string, string | null>;
    Disc?: Record<string, string | null>;
    Box?: Record<string, string | null>;
    Screenshot?: Record<string, string | null>;
    Menu?: Record<string, string | null>;
    Chapter?: Record<string, string | null>;
    BoxRear?: Record<string, string | null>;
    Profile?: Record<string, string | null>;
  } | null;
}

export type PersonKind =
  | "Unknown"
  | "Actor"
  | "Director"
  | "Composer"
  | "Writer"
  | "GuestStar"
  | "Producer"
  | "Conductor"
  | "Lyricist"
  | "Arranger"
  | "Engineer"
  | "Mixer"
  | "Remixer"
  | "Creator"
  | "Artist"
  | "AlbumArtist"
  | "Author"
  | "Illustrator"
  | "Penciller"
  | "Inker"
  | "Colorist"
  | "Letterer"
  | "CoverArtist"
  | "Editor"
  | "Translator"
  | "Narrator";

export interface NameGuidPair {
  Name?: string | null;
  Id?: string;
}

export type DayOfWeek =
  | "Sunday"
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday";

export type CollectionType =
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
  | "folders";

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

export type LocationType = "FileSystem" | "Remote" | "Virtual" | "Offline";

export type MetadataField =
  | "Cast"
  | "Genres"
  | "ProductionLocations"
  | "Studios"
  | "Tags"
  | "Name"
  | "Overview"
  | "Runtime"
  | "OfficialRating";

export type ImageOrientation =
  | "TopLeft"
  | "TopRight"
  | "BottomRight"
  | "BottomLeft"
  | "LeftTop"
  | "RightTop"
  | "RightBottom"
  | "LeftBottom";

export type ChannelType = "TV" | "Radio";

export type ProgramAudio =
  "Mono" | "Stereo" | "Dolby" | "DolbyDigital" | "Thx" | "Atmos";

export type SortOrder = "Ascending" | "Descending";

export type ItemFields =
  | "AirTime"
  | "CanDelete"
  | "CanDownload"
  | "ChannelInfo"
  | "Chapters"
  | "Trickplay"
  | "ChildCount"
  | "CumulativeRunTimeTicks"
  | "CustomRating"
  | "DateCreated"
  | "DateLastMediaAdded"
  | "DisplayPreferencesId"
  | "Etag"
  | "ExternalUrls"
  | "Genres"
  | "ItemCounts"
  | "MediaSourceCount"
  | "MediaSources"
  | "OriginalTitle"
  | "Overview"
  | "ParentId"
  | "Path"
  | "People"
  | "PlayAccess"
  | "ProductionLocations"
  | "ProviderIds"
  | "PrimaryImageAspectRatio"
  | "RecursiveItemCount"
  | "Settings"
  | "SeriesStudio"
  | "SortName"
  | "SpecialEpisodeNumbers"
  | "Studios"
  | "Taglines"
  | "Tags"
  | "RemoteTrailers"
  | "MediaStreams"
  | "SeasonUserData"
  | "DateLastRefreshed"
  | "DateLastSaved"
  | "RefreshState"
  | "ChannelImage"
  | "EnableMediaSourceDisplay"
  | "Width"
  | "Height"
  | "ExtraIds"
  | "LocalTrailerCount"
  | "IsHD"
  | "SpecialFeatureCount";

export type ItemFilter =
  | "IsFolder"
  | "IsNotFolder"
  | "IsUnplayed"
  | "IsPlayed"
  | "IsFavorite"
  | "IsResumable"
  | "Likes"
  | "Dislikes"
  | "IsFavoriteOrLikes";

export type ItemSortBy =
  | "Default"
  | "AiredEpisodeOrder"
  | "Album"
  | "AlbumArtist"
  | "Artist"
  | "DateCreated"
  | "OfficialRating"
  | "DatePlayed"
  | "PremiereDate"
  | "StartDate"
  | "SortName"
  | "Name"
  | "Random"
  | "Runtime"
  | "CommunityRating"
  | "ProductionYear"
  | "PlayCount"
  | "CriticRating"
  | "IsFolder"
  | "IsUnplayed"
  | "IsPlayed"
  | "SeriesSortName"
  | "VideoBitRate"
  | "AirTime"
  | "Studio"
  | "IsFavoriteOrLiked"
  | "DateLastContentAdded"
  | "SeriesDatePlayed"
  | "ParentIndexNumber"
  | "IndexNumber";

export type SeriesStatus = "Continuing" | "Ended" | "Unreleased";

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

export interface AllThemeMediaResult {
  ThemeVideosResult?: ThemeMediaResult | null;
  ThemeSongsResult?: ThemeMediaResult | null;
  SoundtrackSongsResult?: ThemeMediaResult | null;
}

export interface ThemeMediaResult {
  Items?: BaseItemDto[];
  TotalRecordCount?: number;
  StartIndex?: number;
  OwnerId?: string;
}
