# Jellyfin 12.4.0 SDK endpoint coverage

Compared the [Jellyfin demo stable OpenAPI document](https://demo.jellyfin.org/stable/api-docs/openapi.json), which reports `info.version = 12.4.0`, against the SDK working tree at commit `6dc2299`.

| Measure | Count |
| --- | ---: |
| OpenAPI paths | 294 |
| OpenAPI operations, counted by HTTP method and path | 364 |
| SDK route calls | 69 |
| Spec operations with a matching SDK call | 68 |
| Spec operations without a matching SDK call | 296 |
| Missing operations marked deprecated in the spec | 12 |
| SDK route calls without a matching spec operation | 1 |

The comparison matches HTTP methods and path templates, normalizes path parameter names and case, and counts HEAD and explicit alternate routes separately. It accounts for the builder's default GET and avoids double-counting client conveniences that delegate to API methods. Coverage here measures route presence. Request and response conformance, server behavior, and routes outside this document were outside the audit.

## Stage 1. Harmonize the existing SDK

Use the URL family as the default for SDK classes. Make an exception when the operation has a clear home in a Jellyfin workflow. Use recognizable Jellyfin operation names and keep descriptive names when they convey the request more accurately.

| Existing surface | Stage 1 change |
| --- | --- |
| `UserApi.authenticateByName` and `AuthenticationApi` | Rename `AuthenticationApi` and its client getter to `AuthenticationApi` and `client.Authentication`. Move `POST /Users/AuthenticateByName` there as `authenticateUserByName`. User management stays in `UserApi`. |
| `LibraryApi.getSimilarItems` | Move `GET /Items/{itemId}/Similar` to `ItemsApi`. Keep `POST /Library/Refresh` in `LibraryApi` as `refreshLibrary`. |
| `SessionApi` | Move all four `POST /Sessions/Playing` routes (start, ping, progress, and stopped) to `SessionApi` and remove the separate `Playstate` getter. |
| `TVShowsApi` | Rename to `ShowsApi` and expose it as `client.Shows`. Episodes, seasons, next-up, and upcoming episodes stay together. |
| `BrandingApi` | Keep the three splashscreen calls and both branding configuration methods together. The configuration setter remains a workflow exception for `POST /System/Configuration/Branding`. |
| `DevicesApi` | Keep the class and getter name for `/Devices`. Keep `deleteDevices` plural because the route accepts an array of IDs. |
| `ImageApi` and `MediaInfoApi` | Keep item images and playback negotiation in their workflow classes. |

Align existing method names where the Jellyfin operation is clearer, for example `deleteKey` to `revokeKey`, `getAllBackups` to `listBackups`, and `getUpcoming` to `getUpcomingEpisodes`. Preserve the token-handling behavior of `client.authenticateUserByName()` and `client.logout()`.

### Existing user-image migration

**Migration deliverable.** Switch the existing `getUserImage` method from `GET /Users/{userId}/Images/Primary` to `GET /UserImage` and update its options type as part of the ImageApi cleanup. Verify that the request sends `userId` in the query string and that any affected SDK examples and call sites use the new options.

**Breaking change to `getUserImage` options.** Calls to `getUserImage(userId)` still work. The method sends `userId` in the query string and accepts only `tag` and `format` in its optional options object. Remove `maxWidth`, `maxHeight`, `width`, `height`, `quality`, `fillWidth`, `fillHeight`, `percentPlayed`, `unplayedCount`, `blur`, `backgroundColor`, `foregroundLayer`, and `imageIndex` from calls. The new route has no equivalent query options.

Verify moved methods against the baseline inventory, confirm the new client getters and authentication flows, and check the new user-image URL and options. Add new functionality in Stage 2.

## Stage 2. Add the remaining endpoint coverage

Add 275 new operations after Stage 1. Together with the Stage 1 user-image route correction, this accounts for 276 of the 296 route gaps. The audit appendix records the 20 excluded operations.

For each assignment, verify route-specific options and reuse the models already in the SDK. Then implement the API class using the existing request builder and wire the completed classes into `JellyfinClient`. The endpoint tables retain the OpenAPI tags for lookup.

### Stage 2 assignment summary

| Class | Change | Planned operations |
| --- | --- | ---: |
| [ItemsApi](#itemsapi) | existing | 5 |
| [SearchApi](#searchapi) | new | 2 |
| [GenreApi](#genreapi) | new | 2 |
| [PersonApi](#personapi) | new | 2 |
| [StudioApi](#studioapi) | new | 2 |
| [YearApi](#yearapi) | new | 2 |
| [RecommendationsApi](#recommendationsapi) | new | 7 |
| [CollectionsApi](#collectionsapi) | new | 4 |
| [PlaylistsApi](#playlistsapi) | new | 11 |
| [UserApi](#userapi) | existing | 5 |
| [UserDataApi](#userdataapi) | existing | 4 |
| [UserViewsApi](#userviewsapi) | new | 2 |
| [DisplayPreferencesApi](#displaypreferencesapi) | new | 2 |
| [QuickConnectApi](#quickconnectapi) | new | 5 |
| [SessionApi](#sessionapi) | existing | 13 |
| [MediaInfoApi](#mediainfoapi) | existing | 3 |
| [StreamingApi](#streamingapi) | new | 14 |
| [MediaSegmentsApi](#mediasegmentsapi) | new | 1 |
| [TrickplayApi](#trickplayapi) | new | 2 |
| [SubtitlesApi](#subtitlesapi) | new | 10 |
| [LyricsApi](#lyricsapi) | new | 6 |
| [ImageApi](#imageapi) | existing | 35 |
| [BrandingApi](#brandingapi) | existing | 1 |
| [LibraryApi](#libraryapi) | existing | 12 |
| [LibraryStructureApi](#librarystructureapi) | existing | 7 |
| [AuthenticationApi](#authenticationapi) | existing | 2 |
| [DevicesApi](#devicesapi) | existing | 3 |
| [MetadataApi](#metadataapi) | new | 16 |
| [LiveTvConfigurationApi](#livetvconfigurationapi) | new | 12 |
| [SystemApi](#systemapi) | existing | 7 |
| [PluginsApi](#pluginsapi) | new | 17 |
| [ScheduledTasksApi](#scheduledtasksapi) | new | 5 |
| [StartupApi](#startupapi) | new | 2 |
| [LiveTvApi](#livetvapi) | new | 10 |
| [LiveTvRecordingsApi](#livetvrecordingsapi) | new | 15 |
| [ChannelsApi](#channelsapi) | new | 5 |
| [SyncPlayApi](#syncplayapi) | new | 22 |

### Stage 2 endpoint assignments

#### ItemsApi

Item browsing and navigation. Keep resume and ancestor lookup beside the existing item queries.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/UserItems/Resume` | `GetResumeItems` | Library | Missing |
| GET `/Items/{itemId}/Ancestors` | `GetAncestors` | Library | Missing |
| GET `/Items/{itemId}/ThemeMedia` | `GetThemeMedia` | Library | Missing |
| GET `/Items/{itemId}/ThemeSongs` | `GetThemeSongs` | Library | Missing |
| GET `/Items/{itemId}/ThemeVideos` | `GetThemeVideos` | Library | Missing |

#### SearchApi

Search hints and item filter facets using the Filters2 contract.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Items/Filters2` | `GetQueryFilters` | Filter | Missing |
| GET `/Search/Hints` | `GetSearchHints` | Search | Missing |

#### GenreApi

Reuse the route-specific options in `GenreModels.ts`.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Genres` | `GetGenres` | Genre | Missing |
| GET `/Genres/{genreName}` | `GetGenre` | Genre | Missing |

#### PersonApi

Reuse the route-specific options in `PersonModels.ts`.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Persons` | `GetPersons` | Person | Missing |
| GET `/Persons/{name}` | `GetPerson` | Person | Missing |

#### StudioApi

Reuse the route-specific options in `StudioModels.ts`.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Studios` | `GetStudios` | Studio | Missing |
| GET `/Studios/{name}` | `GetStudio` | Studio | Missing |

#### YearApi

Reuse the route-specific options in `YearModels.ts`.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Years` | `GetYears` | Year | Missing |
| GET `/Years/{year}` | `GetYear` | Year | Missing |

#### RecommendationsApi

Put suggestions, movie recommendations, and instant mixes in one discovery surface. Give instant mixes an explicit source type or source-specific methods.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Albums/{itemId}/InstantMix` | `GetInstantMixFromAlbum` | InstantMix | Missing |
| GET `/Artists/{itemId}/InstantMix` | `GetInstantMixFromArtists` | InstantMix | Missing |
| GET `/Items/{itemId}/InstantMix` | `GetInstantMixFromItem` | InstantMix | Missing |
| GET `/Playlists/{itemId}/InstantMix` | `GetInstantMixFromPlaylist` | InstantMix | Missing |
| GET `/Songs/{itemId}/InstantMix` | `GetInstantMixFromSong` | InstantMix | Missing |
| GET `/Movies/Recommendations` | `GetMovieRecommendations` | Movie | Missing |
| GET `/Items/Suggestions` | `GetSuggestions` | Suggestion | Missing |

#### CollectionsApi

Create and edit collections and find collections containing an item.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| POST `/Collections` | `CreateCollection` | Collection | Missing |
| POST `/Collections/{collectionId}/Items` | `AddToCollection` | Collection | Missing |
| DELETE `/Collections/{collectionId}/Items` | `RemoveFromCollection` | Collection | Missing |
| GET `/Items/{itemId}/Collections` | `GetItemCollections` | Library | Missing |

#### PlaylistsApi

Own stored playlist editing, entry ordering, and access grants. Use playlist entry IDs where required by the contract.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| POST `/Playlists` | `CreatePlaylist` | Playlist | Missing |
| POST `/Playlists/{playlistId}` | `UpdatePlaylist` | Playlist | Missing |
| GET `/Playlists/{playlistId}` | `GetPlaylist` | Playlist | Missing |
| POST `/Playlists/{playlistId}/Items` | `AddItemToPlaylist` | Playlist | Missing |
| DELETE `/Playlists/{playlistId}/Items` | `RemoveItemFromPlaylist` | Playlist | Missing |
| GET `/Playlists/{playlistId}/Items` | `GetPlaylistItems` | Playlist | Missing |
| POST `/Playlists/{playlistId}/Items/{itemId}/Move/{newIndex}` | `MoveItem` | Playlist | Missing |
| GET `/Playlists/{playlistId}/Users` | `GetPlaylistUsers` | Playlist | Missing |
| GET `/Playlists/{playlistId}/Users/{userId}` | `GetPlaylistUser` | Playlist | Missing |
| POST `/Playlists/{playlistId}/Users/{userId}` | `UpdatePlaylistUser` | Playlist | Missing |
| DELETE `/Playlists/{playlistId}/Users/{userId}` | `RemoveUserFromPlaylist` | Playlist | Missing |

#### UserApi

Own current user, account settings, password update, and password recovery.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| POST `/Users/Configuration` | `UpdateUserConfiguration` | User | Missing |
| POST `/Users/ForgotPassword` | `ForgotPassword` | Authentication | Missing |
| POST `/Users/ForgotPassword/Pin` | `ForgotPasswordPin` | Authentication | Missing |
| GET `/Users/Me` | `GetCurrentUser` | User | Missing |
| POST `/Users/Password` | `UpdateUserPassword` | User | Missing |

#### UserDataApi

Own per-item user data and ratings alongside favorites and played state.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/UserItems/{itemId}/UserData` | `GetItemUserData` | UserData | Missing |
| POST `/UserItems/{itemId}/UserData` | `UpdateItemUserData` | UserData | Missing |
| DELETE `/UserItems/{itemId}/Rating` | `DeleteUserItemRating` | UserData | Missing |
| POST `/UserItems/{itemId}/Rating` | `UpdateUserItemRating` | UserData | Missing |

#### UserViewsApi

Own the user's library views and grouping options.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/UserViews` | `GetUserViews` | UserView | Missing |
| GET `/UserViews/GroupingOptions` | `GetGroupingOptions` | UserView | Missing |

#### DisplayPreferencesApi

Read and update client-specific display preferences.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/DisplayPreferences/{displayPreferencesId}` | `GetDisplayPreferences` | DisplayPreference | Missing |
| POST `/DisplayPreferences/{displayPreferencesId}` | `UpdateDisplayPreferences` | DisplayPreference | Missing |

#### QuickConnectApi

Own the full initiate, poll, authorize, redeem workflow. Coordinate token adoption with the existing JellyfinClient authentication entry point.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| POST `/QuickConnect/Authorize` | `AuthorizeQuickConnect` | Authentication | Missing |
| GET `/QuickConnect/Connect` | `GetQuickConnectState` | Authentication | Missing |
| GET `/QuickConnect/Enabled` | `GetQuickConnectEnabled` | Authentication | Missing |
| POST `/QuickConnect/Initiate` | `InitiateQuickConnect` | Authentication | Missing |
| POST `/Users/AuthenticateWithQuickConnect` | `AuthenticateWithQuickConnect` | Authentication | Missing |

#### SessionApi

Own session discovery, remote commands, capabilities, and viewing reports. Local playback reporting already lives in Playstate.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Sessions` | `GetSessions` | Session | Missing |
| POST `/Sessions/{sessionId}/Command` | `SendFullGeneralCommand` | Session | Missing |
| POST `/Sessions/{sessionId}/Command/{command}` | `SendGeneralCommand` | Session | Missing |
| POST `/Sessions/{sessionId}/Message` | `SendMessageCommand` | Session | Missing |
| POST `/Sessions/{sessionId}/Playing` | `Play` | Session | Missing |
| POST `/Sessions/{sessionId}/Playing/{command}` | `SendPlaystateCommand` | Session | Missing |
| POST `/Sessions/{sessionId}/System/{command}` | `SendSystemCommand` | Session | Missing |
| POST `/Sessions/{sessionId}/User/{userId}` | `AddUserToSession` | Session | Missing |
| DELETE `/Sessions/{sessionId}/User/{userId}` | `RemoveUserFromSession` | Session | Missing |
| POST `/Sessions/{sessionId}/Viewing` | `DisplayContent` | Session | Missing |
| POST `/Sessions/Capabilities` | `PostCapabilities` | Session | Missing |
| POST `/Sessions/Capabilities/Full` | `PostFullCapabilities` | Session | Missing |
| POST `/Sessions/Viewing` | `ReportViewing` | Session | Missing |

#### MediaInfoApi

Own live-stream negotiation and the bitrate probe alongside PlaybackInfo.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| POST `/LiveStreams/Close` | `CloseLiveStream` | MediaInfo | Missing |
| POST `/LiveStreams/Open` | `OpenLiveStream` | MediaInfo | Missing |
| GET `/Playback/BitrateTest` | `GetBitrateTestBytes` | MediaInfo | Missing |

#### StreamingApi

Own direct audio/video delivery, audio universal streaming, video attachments, and additional parts. Expose container selection as an option where it selects a route variant.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Audio/{itemId}/stream` | `GetAudioStream` | Audio | Missing |
| HEAD `/Audio/{itemId}/stream` | `HeadAudioStream` | Audio | Missing |
| GET `/Audio/{itemId}/stream.{container}` | `GetAudioStreamByContainer` | Audio | Missing |
| HEAD `/Audio/{itemId}/stream.{container}` | `HeadAudioStreamByContainer` | Audio | Missing |
| GET `/Items/{itemId}/Download` | `GetDownload` | Library | Missing |
| GET `/Items/{itemId}/File` | `GetFile` | Library | Missing |
| GET `/Audio/{itemId}/universal` | `GetUniversalAudioStream` | Audio | Missing |
| HEAD `/Audio/{itemId}/universal` | `HeadUniversalAudioStream` | Audio | Missing |
| GET `/Videos/{videoId}/{mediaSourceId}/Attachments/{index}` | `GetAttachment` | Video | Missing |
| GET `/Videos/{itemId}/AdditionalParts` | `GetAdditionalPart` | Video | Missing |
| GET `/Videos/{itemId}/stream` | `GetVideoStream` | Video | Missing |
| HEAD `/Videos/{itemId}/stream` | `HeadVideoStream` | Video | Missing |
| GET `/Videos/{itemId}/stream.{container}` | `GetVideoStreamByContainer` | Video | Missing |
| HEAD `/Videos/{itemId}/stream.{container}` | `HeadVideoStreamByContainer` | Video | Missing |

#### MediaSegmentsApi

Expose semantic item segments such as intros and credits as playback timeline data.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/MediaSegments/{itemId}` | `GetItemSegments` | MediaSegment | Missing |

#### TrickplayApi

Own scrub-preview tiles and the associated HLS playlist.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Videos/{itemId}/Trickplay/{width}/{index}.jpg` | `GetTrickplayTileImage` | TrickPlay | Missing |
| GET `/Videos/{itemId}/Trickplay/{width}/tiles.m3u8` | `GetTrickplayHlsPlaylist` | TrickPlay | Missing |

#### SubtitlesApi

Own subtitle delivery, manifests, font assets, provider lookup, and subtitle management.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/FallbackFont/Fonts` | `GetFallbackFontList` | Subtitle | Missing |
| GET `/FallbackFont/Fonts/{name}` | `GetFallbackFont` | Subtitle | Missing |
| GET `/Items/{itemId}/RemoteSearch/Subtitles/{language}` | `SearchRemoteSubtitles` | Subtitle | Missing |
| POST `/Items/{itemId}/RemoteSearch/Subtitles/{subtitleId}` | `DownloadRemoteSubtitles` | Subtitle | Missing |
| GET `/Providers/Subtitles/Subtitles/{subtitleId}` | `GetRemoteSubtitles` | Subtitle | Missing |
| GET `/Videos/{itemId}/{mediaSourceId}/Subtitles/{index}/subtitles.m3u8` | `GetSubtitlePlaylist` | Subtitle | Missing |
| POST `/Videos/{itemId}/Subtitles` | `UploadSubtitle` | Subtitle | Missing |
| DELETE `/Videos/{itemId}/Subtitles/{index}` | `DeleteSubtitle` | Subtitle | Missing |
| GET `/Videos/{routeItemId}/{routeMediaSourceId}/Subtitles/{routeIndex}/{routeStartPositionTicks}/Stream.{routeFormat}` | `GetSubtitleWithTicks` | Subtitle | Missing |
| GET `/Videos/{routeItemId}/{routeMediaSourceId}/Subtitles/{routeIndex}/Stream.{routeFormat}` | `GetSubtitle` | Subtitle | Missing |

#### LyricsApi

Own local lyrics and provider-backed discovery and download.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Audio/{itemId}/Lyrics` | `GetLyrics` | Lyric | Missing |
| POST `/Audio/{itemId}/Lyrics` | `UploadLyrics` | Lyric | Missing |
| DELETE `/Audio/{itemId}/Lyrics` | `DeleteLyrics` | Lyric | Missing |
| GET `/Audio/{itemId}/RemoteSearch/Lyrics` | `SearchRemoteLyrics` | Lyric | Missing |
| POST `/Audio/{itemId}/RemoteSearch/Lyrics/{lyricId}` | `DownloadRemoteLyrics` | Lyric | Missing |
| GET `/Providers/Lyrics/{lyricId}` | `GetRemoteLyrics` | Lyric | Missing |

#### ImageApi

Own local item and entity images, user images, and remote artwork lookup/import. Use optional indexes and typed image targets where they make route selection clear.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Artists/{name}/Images/{imageType}/{imageIndex}` | `GetArtistImage` | Image | Missing |
| HEAD `/Artists/{name}/Images/{imageType}/{imageIndex}` | `HeadArtistImage` | Image | Missing |
| GET `/Genres/{name}/Images/{imageType}` | `GetGenreImage` | Image | Missing |
| HEAD `/Genres/{name}/Images/{imageType}` | `HeadGenreImage` | Image | Missing |
| GET `/Genres/{name}/Images/{imageType}/{imageIndex}` | `GetGenreImageByIndex` | Image | Missing |
| HEAD `/Genres/{name}/Images/{imageType}/{imageIndex}` | `HeadGenreImageByIndex` | Image | Missing |
| GET `/Items/{itemId}/Images` | `GetItemImageInfos` | Image | Missing |
| DELETE `/Items/{itemId}/Images/{imageType}` | `DeleteItemImage` | Image | Missing |
| POST `/Items/{itemId}/Images/{imageType}` | `SetItemImage` | Image | Missing |
| HEAD `/Items/{itemId}/Images/{imageType}` | `HeadItemImage` | Image | Missing |
| DELETE `/Items/{itemId}/Images/{imageType}/{imageIndex}` | `DeleteItemImageByIndex` | Image | Missing |
| POST `/Items/{itemId}/Images/{imageType}/{imageIndex}` | `SetItemImageByIndex` | Image | Missing |
| GET `/Items/{itemId}/Images/{imageType}/{imageIndex}` | `GetItemImageByIndex` | Image | Missing |
| HEAD `/Items/{itemId}/Images/{imageType}/{imageIndex}` | `HeadItemImageByIndex` | Image | Missing |
| GET `/Items/{itemId}/Images/{imageType}/{imageIndex}/{tag}/{format}/{maxWidth}/{maxHeight}/{percentPlayed}/{unplayedCount}` | `GetItemImage2` | Image | Missing |
| HEAD `/Items/{itemId}/Images/{imageType}/{imageIndex}/{tag}/{format}/{maxWidth}/{maxHeight}/{percentPlayed}/{unplayedCount}` | `HeadItemImage2` | Image | Missing |
| POST `/Items/{itemId}/Images/{imageType}/{imageIndex}/Index` | `UpdateItemImageIndex` | Image | Missing |
| GET `/MusicGenres/{name}/Images/{imageType}` | `GetMusicGenreImage` | Image | Missing |
| HEAD `/MusicGenres/{name}/Images/{imageType}` | `HeadMusicGenreImage` | Image | Missing |
| GET `/MusicGenres/{name}/Images/{imageType}/{imageIndex}` | `GetMusicGenreImageByIndex` | Image | Missing |
| HEAD `/MusicGenres/{name}/Images/{imageType}/{imageIndex}` | `HeadMusicGenreImageByIndex` | Image | Missing |
| GET `/Persons/{name}/Images/{imageType}` | `GetPersonImage` | Image | Missing |
| HEAD `/Persons/{name}/Images/{imageType}` | `HeadPersonImage` | Image | Missing |
| GET `/Persons/{name}/Images/{imageType}/{imageIndex}` | `GetPersonImageByIndex` | Image | Missing |
| HEAD `/Persons/{name}/Images/{imageType}/{imageIndex}` | `HeadPersonImageByIndex` | Image | Missing |
| GET `/Studios/{name}/Images/{imageType}` | `GetStudioImage` | Image | Missing |
| HEAD `/Studios/{name}/Images/{imageType}` | `HeadStudioImage` | Image | Missing |
| GET `/Studios/{name}/Images/{imageType}/{imageIndex}` | `GetStudioImageByIndex` | Image | Missing |
| HEAD `/Studios/{name}/Images/{imageType}/{imageIndex}` | `HeadStudioImageByIndex` | Image | Missing |
| POST `/UserImage` | `PostUserImage` | Image | Missing |
| DELETE `/UserImage` | `DeleteUserImage` | Image | Missing |
| HEAD `/UserImage` | `HeadUserImage` | Image | Missing |
| GET `/Items/{itemId}/RemoteImages` | `GetRemoteImages` | RemoteImage | Missing |
| POST `/Items/{itemId}/RemoteImages/Download` | `DownloadRemoteImage` | RemoteImage | Missing |
| GET `/Items/{itemId}/RemoteImages/Providers` | `GetRemoteImageProviders` | RemoteImage | Missing |

#### BrandingApi

Expose branding CSS as text through `GET /Branding/Css` only. Both paths use `GetBrandingCss`. [Branding controller](https://fossies.org/linux/misc/jellyfin-12.4.tar.gz/jellyfin-12.4/Jellyfin.Api/Controllers/BrandingController.cs#l55)

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Branding/Css` | `GetBrandingCss` | Branding | Missing |

#### LibraryApi

Own item refresh and deletion, library summaries and paths, and media-ingest notifications. The existing `GET /Items/{itemId}/Similar` covers the same action as the five type-specific routes. Skip those aliases. [Library controller](https://fossies.org/linux/misc/jellyfin-12.4.tar.gz/jellyfin-12.4/Jellyfin.Api/Controllers/LibraryController.cs#l800)

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| POST `/Items/{itemId}/Refresh` | `RefreshItem` | Library | Missing |
| DELETE `/Items` | `DeleteItems` | Library | Missing |
| DELETE `/Items/{itemId}` | `DeleteItem` | Library | Missing |
| GET `/Items/Counts` | `GetItemCounts` | Library | Missing |
| GET `/Libraries/AvailableOptions` | `GetLibraryOptionsInfo` | Library | Missing |
| POST `/Library/Media/Updated` | `PostUpdatedMedia` | Library | Missing |
| GET `/Library/MediaFolders` | `GetMediaFolders` | Library | Missing |
| POST `/Library/Movies/Added` | `PostAddedMovies` | Library | Missing |
| POST `/Library/Movies/Updated` | `PostUpdatedMovies` | Library | Missing |
| GET `/Library/PhysicalPaths` | `GetPhysicalPaths` | Library | Missing |
| POST `/Library/Series/Added` | `PostAddedSeries` | Library | Missing |
| POST `/Library/Series/Updated` | `PostUpdatedSeries` | Library | Missing |

#### LibraryStructureApi

Own virtual folders, library options, and media paths.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| POST `/Library/VirtualFolders` | `AddVirtualFolder` | LibraryStructure | Missing |
| DELETE `/Library/VirtualFolders` | `RemoveVirtualFolder` | LibraryStructure | Missing |
| POST `/Library/VirtualFolders/LibraryOptions` | `UpdateLibraryOptions` | LibraryStructure | Missing |
| POST `/Library/VirtualFolders/Name` | `RenameVirtualFolder` | LibraryStructure | Missing |
| POST `/Library/VirtualFolders/Paths` | `AddMediaPath` | LibraryStructure | Missing |
| DELETE `/Library/VirtualFolders/Paths` | `RemoveMediaPath` | LibraryStructure | Missing |
| POST `/Library/VirtualFolders/Paths/Update` | `UpdateMediaPath` | LibraryStructure | Missing |

#### AuthenticationApi

Add authentication and reset-provider discovery alongside API key management.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Auth/PasswordResetProviders` | `GetPasswordResetProviders` | Authentication | Missing |
| GET `/Auth/Providers` | `GetAuthProviders` | Authentication | Missing |

#### DevicesApi

Own device details and options alongside existing list and delete methods.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Devices/Info` | `GetDeviceInfo` | Device | Missing |
| GET `/Devices/Options` | `GetDeviceOptions` | Device | Missing |
| POST `/Devices/Options` | `UpdateDeviceOptions` | Device | Missing |

#### MetadataApi

Own metadata edits, editor info, external IDs, remote matching, and video-version management. Keep typed searches discoverable by media type.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Items/{itemId}/ExternalIdInfos` | `GetExternalIdInfos` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/Apply/{itemId}` | `ApplySearchCriteria` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/Book` | `GetBookRemoteSearchResults` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/BoxSet` | `GetBoxSetRemoteSearchResults` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/Movie` | `GetMovieRemoteSearchResults` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/MusicAlbum` | `GetMusicAlbumRemoteSearchResults` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/MusicArtist` | `GetMusicArtistRemoteSearchResults` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/MusicVideo` | `GetMusicVideoRemoteSearchResults` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/Person` | `GetPersonRemoteSearchResults` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/Series` | `GetSeriesRemoteSearchResults` | ItemLookup | Missing |
| POST `/Items/RemoteSearch/Trailer` | `GetTrailerRemoteSearchResults` | ItemLookup | Missing |
| POST `/Items/{itemId}` | `UpdateItem` | ItemUpdate | Missing |
| POST `/Items/{itemId}/ContentType` | `UpdateItemContentType` | ItemUpdate | Missing |
| GET `/Items/{itemId}/MetadataEditor` | `GetMetadataEditorInfo` | ItemUpdate | Missing |
| DELETE `/Videos/{itemId}/AlternateSources` | `DeleteAlternateSources` | Video | Missing |
| POST `/Videos/MergeVersions` | `MergeVersions` | Video | Missing |

#### LiveTvConfigurationApi

Own tuner and listings configuration. Implement tuner discovery only through `GET /LiveTv/Tuners/Discover`. Both route attributes are on the same `LiveTvController.DiscoverTuners` action. The misspelled alias appears in the inventory for spec coverage and is excluded from implementation. [Jellyfin 12.4 controller source](https://fossies.org/linux/misc/jellyfin-12.4.tar.gz/jellyfin-12.4/Jellyfin.Api/Controllers/LiveTvController.cs#l1101)

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/LiveTv/ChannelMappingOptions` | `GetChannelMappingOptions` | LiveTv | Missing |
| POST `/LiveTv/ChannelMappings` | `SetChannelMapping` | LiveTv | Missing |
| POST `/LiveTv/ListingProviders` | `AddListingProvider` | LiveTv | Missing |
| DELETE `/LiveTv/ListingProviders` | `DeleteListingProvider` | LiveTv | Missing |
| GET `/LiveTv/ListingProviders/Default` | `GetDefaultListingProvider` | LiveTv | Missing |
| GET `/LiveTv/ListingProviders/Lineups` | `GetLineups` | LiveTv | Missing |
| GET `/LiveTv/ListingProviders/SchedulesDirect/Countries` | `GetSchedulesDirectCountries` | LiveTv | Missing |
| POST `/LiveTv/TunerHosts` | `AddTunerHost` | LiveTv | Missing |
| DELETE `/LiveTv/TunerHosts` | `DeleteTunerHost` | LiveTv | Missing |
| GET `/LiveTv/TunerHosts/Types` | `GetTunerHostTypes` | LiveTv | Missing |
| POST `/LiveTv/Tuners/{tunerId}/Reset` | `ResetTuner` | LiveTv | Missing |
| GET `/LiveTv/Tuners/Discover` | `DiscoverTuners` | LiveTv | Missing |

#### SystemApi

Add server reachability, endpoint info, server time, activity logs, client-log upload, and metadata defaults. GET and POST `/System/Ping` share a controller action. Keep both verbs in the mapping. [System controller](https://fossies.org/linux/misc/jellyfin-12.4.tar.gz/jellyfin-12.4/Jellyfin.Api/Controllers/SystemController.cs#l102)

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/System/ActivityLog/Entries` | `GetLogEntries` | System | Missing |
| POST `/ClientLog/Document` | `LogFile` | System | Missing |
| GET `/System/Configuration/MetadataOptions/Default` | `GetDefaultMetadataOptions` | System | Missing |
| GET `/System/Endpoint` | `GetEndpointInfo` | System | Missing |
| GET `/System/Ping` | `GetPingSystem` | System | Missing |
| POST `/System/Ping` | `PostPingSystem` | System | Missing |
| GET `/GetUtcTime` | `GetUtcTime` | System | Missing |

#### PluginsApi

Own installed plugins, configuration, dashboard assets, package lifecycle, and repositories.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/web/ConfigurationPage` | `GetDashboardConfigurationPage` | Plugin | Missing |
| GET `/web/ConfigurationPages` | `GetConfigurationPages` | Plugin | Missing |
| GET `/Packages` | `GetPackages` | Plugin | Missing |
| GET `/Packages/{name}` | `GetPackageInfo` | Plugin | Missing |
| POST `/Packages/Installed/{name}` | `InstallPackage` | Plugin | Missing |
| DELETE `/Packages/Installing/{packageId}` | `CancelPackageInstallation` | Plugin | Missing |
| GET `/Repositories` | `GetRepositories` | Plugin | Missing |
| POST `/Repositories` | `SetRepositories` | Plugin | Missing |
| GET `/Plugins` | `GetPlugins` | Plugin | Missing |
| DELETE `/Plugins/{pluginId}` | `UninstallPlugin` | Plugin | Missing |
| DELETE `/Plugins/{pluginId}/{version}` | `UninstallPluginByVersion` | Plugin | Missing |
| POST `/Plugins/{pluginId}/{version}/Disable` | `DisablePlugin` | Plugin | Missing |
| POST `/Plugins/{pluginId}/{version}/Enable` | `EnablePlugin` | Plugin | Missing |
| GET `/Plugins/{pluginId}/{version}/Image` | `GetPluginImage` | Plugin | Missing |
| GET `/Plugins/{pluginId}/Configuration` | `GetPluginConfiguration` | Plugin | Missing |
| POST `/Plugins/{pluginId}/Configuration` | `UpdatePluginConfiguration` | Plugin | Missing |
| POST `/Plugins/{pluginId}/Manifest` | `GetPluginManifest` | Plugin | Missing |

#### ScheduledTasksApi

Own task listing, triggers, and execution controls.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/ScheduledTasks` | `GetTasks` | ScheduledTask | Missing |
| GET `/ScheduledTasks/{taskId}` | `GetTask` | ScheduledTask | Missing |
| POST `/ScheduledTasks/{taskId}/Triggers` | `UpdateTask` | ScheduledTask | Missing |
| POST `/ScheduledTasks/Running/{taskId}` | `StartTask` | ScheduledTask | Missing |
| DELETE `/ScheduledTasks/Running/{taskId}` | `StopTask` | ScheduledTask | Missing |

#### StartupApi

Own wizard completion and startup-user updates.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| POST `/Startup/Complete` | `CompleteWizard` | Startup | Missing |
| POST `/Startup/User` | `UpdateStartupUser` | Startup | Missing |

#### LiveTvApi

Own channels, EPG queries, and Live TV stream and recording-file delivery.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/LiveTv/Channels` | `GetLiveTvChannels` | LiveTv | Missing |
| GET `/LiveTv/Channels/{channelId}` | `GetChannel` | LiveTv | Missing |
| GET `/LiveTv/GuideInfo` | `GetGuideInfo` | LiveTv | Missing |
| GET `/LiveTv/Info` | `GetLiveTvInfo` | LiveTv | Missing |
| GET `/LiveTv/LiveRecordings/{recordingId}/stream` | `GetLiveRecordingFile` | LiveTv | Missing |
| GET `/LiveTv/LiveStreamFiles/{streamId}/stream.{container}` | `GetLiveStreamFile` | LiveTv | Missing |
| GET `/LiveTv/Programs` | `GetLiveTvPrograms` | LiveTv | Missing |
| POST `/LiveTv/Programs` | `GetPrograms` | LiveTv | Missing |
| GET `/LiveTv/Programs/{programId}` | `GetProgram` | LiveTv | Missing |
| GET `/LiveTv/Programs/Recommended` | `GetRecommendedPrograms` | LiveTv | Missing |

#### LiveTvRecordingsApi

Own recordings, recording folders, recording timers, and series timers.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/LiveTv/Recordings` | `GetRecordings` | LiveTv | Missing |
| GET `/LiveTv/Recordings/{recordingId}` | `GetRecording` | LiveTv | Missing |
| DELETE `/LiveTv/Recordings/{recordingId}` | `DeleteRecording` | LiveTv | Missing |
| GET `/LiveTv/Recordings/Folders` | `GetRecordingFolders` | LiveTv | Missing |
| GET `/LiveTv/SeriesTimers` | `GetSeriesTimers` | LiveTv | Missing |
| POST `/LiveTv/SeriesTimers` | `CreateSeriesTimer` | LiveTv | Missing |
| GET `/LiveTv/SeriesTimers/{timerId}` | `GetSeriesTimer` | LiveTv | Missing |
| DELETE `/LiveTv/SeriesTimers/{timerId}` | `CancelSeriesTimer` | LiveTv | Missing |
| POST `/LiveTv/SeriesTimers/{timerId}` | `UpdateSeriesTimer` | LiveTv | Missing |
| GET `/LiveTv/Timers` | `GetTimers` | LiveTv | Missing |
| POST `/LiveTv/Timers` | `CreateTimer` | LiveTv | Missing |
| GET `/LiveTv/Timers/{timerId}` | `GetTimer` | LiveTv | Missing |
| DELETE `/LiveTv/Timers/{timerId}` | `CancelTimer` | LiveTv | Missing |
| POST `/LiveTv/Timers/{timerId}` | `UpdateTimer` | LiveTv | Missing |
| GET `/LiveTv/Timers/Defaults` | `GetDefaultTimer` | LiveTv | Missing |

#### ChannelsApi

Own provider-backed Jellyfin channels, their capabilities, and item browsing.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/Channels` | `GetChannels` | Channel | Missing |
| GET `/Channels/{channelId}/Features` | `GetChannelFeatures` | Channel | Missing |
| GET `/Channels/{channelId}/Items` | `GetChannelItems` | Channel | Missing |
| GET `/Channels/Features` | `GetAllChannelFeatures` | Channel | Missing |
| GET `/Channels/Items/Latest` | `GetLatestChannelItems` | Channel | Missing |

#### SyncPlayApi

Own group membership, shared queue, synchronization, and playback controls.

| Method and path | OpenAPI operation | Tag | Status |
| --- | --- | --- | --- |
| GET `/SyncPlay/{id}` | `SyncPlayGetGroup` | SyncPlay | Missing |
| POST `/SyncPlay/Buffering` | `SyncPlayBuffering` | SyncPlay | Missing |
| POST `/SyncPlay/Join` | `SyncPlayJoinGroup` | SyncPlay | Missing |
| POST `/SyncPlay/Leave` | `SyncPlayLeaveGroup` | SyncPlay | Missing |
| GET `/SyncPlay/List` | `SyncPlayGetGroups` | SyncPlay | Missing |
| POST `/SyncPlay/MovePlaylistItem` | `SyncPlayMovePlaylistItem` | SyncPlay | Missing |
| POST `/SyncPlay/New` | `SyncPlayCreateGroup` | SyncPlay | Missing |
| POST `/SyncPlay/NextItem` | `SyncPlayNextItem` | SyncPlay | Missing |
| POST `/SyncPlay/Pause` | `SyncPlayPause` | SyncPlay | Missing |
| POST `/SyncPlay/Ping` | `SyncPlayPing` | SyncPlay | Missing |
| POST `/SyncPlay/PreviousItem` | `SyncPlayPreviousItem` | SyncPlay | Missing |
| POST `/SyncPlay/Queue` | `SyncPlayQueue` | SyncPlay | Missing |
| POST `/SyncPlay/Ready` | `SyncPlayReady` | SyncPlay | Missing |
| POST `/SyncPlay/RemoveFromPlaylist` | `SyncPlayRemoveFromPlaylist` | SyncPlay | Missing |
| POST `/SyncPlay/Seek` | `SyncPlaySeek` | SyncPlay | Missing |
| POST `/SyncPlay/SetIgnoreWait` | `SyncPlaySetIgnoreWait` | SyncPlay | Missing |
| POST `/SyncPlay/SetNewQueue` | `SyncPlaySetNewQueue` | SyncPlay | Missing |
| POST `/SyncPlay/SetPlaylistItem` | `SyncPlaySetPlaylistItem` | SyncPlay | Missing |
| POST `/SyncPlay/SetRepeatMode` | `SyncPlaySetRepeatMode` | SyncPlay | Missing |
| POST `/SyncPlay/SetShuffleMode` | `SyncPlaySetShuffleMode` | SyncPlay | Missing |
| POST `/SyncPlay/Stop` | `SyncPlayStop` | SyncPlay | Missing |
| POST `/SyncPlay/Unpause` | `SyncPlayUnpause` | SyncPlay | Missing |

### Shared models and ownership

The registry identifies existing canonical models for the coverage work. Use it as a reuse reference alongside the SDK source. The original dependency analysis includes the user-image migration, which now belongs to Stage 1.

The shared models pass is already merged. API implementations should reuse the existing declarations and confirm the contract for the operation they implement.

#### Shared schema registry

| OpenAPI schema | Canonical type | Owner | Model file | Action | Planned consumers |
| --- | --- | --- | --- | --- | --- |
| `AccessSchedule` | `AccessSchedule` | UserApi | `UserModels.ts` | Reuse | QuickConnectApi, UserApi |
| `AudioSpatialFormat` | `AudioSpatialFormat` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `BaseItemDto` | `BaseItemDto` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `BaseItemDtoQueryResult` | `ItemsResponse<BaseItemDto>` | ItemsApi | `Shared.ts` | Reuse generic | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, PlaylistsApi, RecommendationsApi, StreamingApi, UserViewsApi |
| `BaseItemKind` | `BaseItemKind` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SearchApi, SessionApi, StreamingApi, UserViewsApi |
| `BaseItemPerson` | `BaseItemPerson` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `ChannelType` | `ChannelType` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `ChapterInfo` | `ChapterInfo` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `ClientCapabilitiesDto` | `ClientCapabilitiesDto` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, QuickConnectApi, SessionApi |
| `CodecProfile` | `CodecProfile` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `CodecType` | `CodecType` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `CollectionType` | `CollectionType` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `ContainerProfile` | `ContainerProfile` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `DayOfWeek` | `DayOfWeek` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, ScheduledTasksApi, SessionApi, StreamingApi, UserViewsApi |
| `DeviceProfile` | `DeviceProfile` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `DirectPlayProfile` | `DirectPlayProfile` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `DlnaProfileType` | `DlnaProfileType` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `DynamicDayOfWeek` | `DynamicDayOfWeek` | UserApi | `UserModels.ts` | Reuse | QuickConnectApi, UserApi |
| `EncodingContext` | `EncodingContext` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi, StreamingApi |
| `ExternalUrl` | `ExternalUrl` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `ExtraType` | `ExtraType` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `GeneralCommandType` | `GeneralCommandType` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, QuickConnectApi, SessionApi |
| `HardwareAccelerationType` | `HardwareAccelerationType` | SessionApi | `SessionModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `ImageOption` | `ImageOption` | LibraryStructureApi | `LibraryStructureModels.ts` | Reuse | LibraryApi, LibraryStructureApi |
| `ImageOrientation` | `ImageOrientation` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `ImageType` | `ImageType` | ImageApi | `ImageModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ImageApi, ItemsApi, LibraryApi, LibraryStructureApi, LiveTvApi, LiveTvRecordingsApi, PlaylistsApi, RecommendationsApi |
| `IsoType` | `IsoType` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `ItemFields` | `ItemFields` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LiveTvApi, LiveTvRecordingsApi, PlaylistsApi, RecommendationsApi |
| `ItemFilter` | `ItemFilter` | ItemsApi | `ItemsModels.ts` | Reuse | PersonApi, ChannelsApi |
| `ItemSortBy` | `ItemSortBy` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, YearApi, ChannelsApi, ItemsApi, LiveTvApi |
| `LocationType` | `LocationType` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `MediaAttachment` | `MediaAttachment` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `MediaProtocol` | `MediaProtocol` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `MediaSourceInfo` | `MediaSourceInfo` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `MediaSourceType` | `MediaSourceType` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `MediaStream` | `MediaStream` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `MediaStreamProtocol` | `MediaStreamProtocol` | DevicesApi | `DeviceModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, DevicesApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `MediaStreamType` | `MediaStreamType` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `MediaType` | `MediaType` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, DevicesApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SearchApi, SessionApi, StreamingApi, UserViewsApi |
| `MediaUrl` | `MediaUrl` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `MetadataField` | `MetadataField` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `NameGuidPair` | `NameGuidPair` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SearchApi, SessionApi, StreamingApi, UserViewsApi |
| `NameIdPair` | `NameIdPair` | Integration | `Shared.ts` | Reuse | AuthenticationApi, LiveTvConfigurationApi |
| `NameValuePair` | `NameValuePair` | SystemApi | `SystemModels.ts` | Reuse | LiveTvConfigurationApi, MetadataApi, SearchApi |
| `PersonKind` | `PersonKind` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `PlayAccess` | `PlayAccess` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `PlaybackOrder` | `PlaybackOrder` | SessionApi | `PlaybackModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `PlayerStateInfo` | `PlayerStateInfo` | SessionApi | `SessionModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `PlayMethod` | `PlayMethod` | SessionApi | `PlaybackModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `ProfileCondition` | `ProfileCondition` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `ProfileConditionType` | `ProfileConditionType` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `ProfileConditionValue` | `ProfileConditionValue` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `ProgramAudio` | `ProgramAudio` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `QueueItem` | `QueueItem` | SessionApi | `PlaybackModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `RepeatMode` | `RepeatMode` | SessionApi | `PlaybackModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `SessionInfoDto` | `SessionInfoDto` | SessionApi | `SessionModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `SessionUserInfo` | `SessionUserInfo` | SessionApi | `SessionModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `SortOrder` | `SortOrder` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, YearApi, ChannelsApi, DisplayPreferencesApi, ItemsApi, LiveTvApi, LiveTvRecordingsApi, SystemApi |
| `SubtitleDeliveryMethod` | `SubtitleDeliveryMethod` | DevicesApi | `DeviceModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, DevicesApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `SubtitlePlaybackMode` | `SubtitlePlaybackMode` | UserApi | `UserModels.ts` | Reuse | QuickConnectApi, UserApi |
| `SubtitleProfile` | `SubtitleProfile` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `SyncPlayUserAccessType` | `SyncPlayUserAccessType` | UserApi | `UserModels.ts` | Reuse | QuickConnectApi, UserApi |
| `TranscodeReason` | `TranscodeReason` | SessionApi | `SessionModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `TranscodeSeekInfo` | `TranscodeSeekInfo` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `TranscodingInfo` | `TranscodingInfo` | SessionApi | `SessionModels.ts` | Reuse | QuickConnectApi, SessionApi |
| `TranscodingProfile` | `TranscodingProfile` | DevicesApi | `DeviceModels.ts` | Reuse | DevicesApi, MediaInfoApi, QuickConnectApi, SessionApi |
| `TransportStreamTimestamp` | `TransportStreamTimestamp` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `TrickplayInfoDto` | `TrickplayInfoDto` | ItemsApi | `ItemsModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `UnratedItem` | `UnratedItem` | UserApi | `UserModels.ts` | Reuse | QuickConnectApi, UserApi |
| `UserConfiguration` | `UserConfiguration` | UserApi | `UserModels.ts` | Reuse | QuickConnectApi, UserApi |
| `UserDto` | `UserDto` | UserApi | `UserModels.ts` | Reuse | QuickConnectApi, UserApi |
| `UserItemDataDto` | `UserItemDataDto` | UserApi | `UserModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserDataApi, UserViewsApi |
| `UserPolicy` | `UserPolicy` | UserApi | `UserModels.ts` | Reuse | QuickConnectApi, UserApi |
| `Video3DFormat` | `Video3DFormat` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `VideoRange` | `VideoRange` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `VideoRangeType` | `VideoRangeType` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |
| `VideoType` | `VideoType` | MediaInfoApi | `MediaInfoModels.ts` | Reuse | GenreApi, PersonApi, StudioApi, YearApi, ChannelsApi, CollectionsApi, ItemsApi, LibraryApi, LiveTvApi, LiveTvRecordingsApi, MediaInfoApi, MetadataApi, PlaylistsApi, QuickConnectApi, RecommendationsApi, SessionApi, StreamingApi, UserViewsApi |

#### Reuse and contract checks

- `BaseItemDtoQueryResult` maps to `ItemsResponse<BaseItemDto>`. Reuse the existing `Items`, `TotalRecordCount`, and `StartIndex` envelope. ItemsApi owns any compatibility correction to this generic in coordination with integration.
- Reuse `NameIdPair` from `Shared.ts` for AuthenticationApi provider discovery and LiveTvConfigurationApi tuner host types. Keep `NameGuidPair` as its existing item model with its own contract.
- QuickConnectApi reuses `AuthenticationResult` from UserApi, including its nested `SessionInfoDto` from SessionApi. ImageApi reuses `ImageFormat` and owns the narrower user-image options type described in Stage 1.
- PluginsApi reuses `PackageInfo`, `VersionInfo`, `RepositoryInfo` from `SystemModels.ts`. SystemApi owns the existing declarations because server installation data also uses them. Package metadata uses lower camel case keys, while repository settings use PascalCase keys.
- SyncPlayApi owns `GroupRepeatMode`, `GroupShuffleMode` under the SyncPlay wire contract. The shuffle values are `Sorted`, `Shuffle`. The existing `PlaybackOrder` uses `Default` in place of `Sorted`. Keep `UpdateUserItemDataDto` under UserDataApi as the write contract alongside the existing `UserItemDataDto` read model owned by UserApi.
- `ProblemDetails` is referenced by error responses on 124 planned operations. The integration owner handles it centrally if structured error decoding is added to `JellyfinApiError`. Current endpoint assignments can use the existing error handling.

Reuse designates a canonical declaration. Validate field names, optionality, nullability, and enum values against each relevant contract before changing that declaration. Preserve differences between wire contracts where they affect serialization.

#### Class-specific schema ownership

The table lists the remaining named schemas, including nested dependencies. Reuse the existing declarations from the models pass. The assignment identifies which class needs each contract. Shared schemas are listed in the registry above.

| Assignment | Stage 2 model dependencies | Existing declarations to reuse, by owner |
| --- | --- | --- |
| ItemsApi | `AllThemeMediaResult`, `ThemeMediaResult` | — |
| SearchApi | `QueryFilters`, `SearchHint`, `SearchHintResult` | — |
| GenreApi | — | — |
| PersonApi | — | — |
| StudioApi | — | — |
| YearApi | — | — |
| RecommendationsApi | `RecommendationDto`, `RecommendationType` | — |
| CollectionsApi | `CollectionCreationResult` | — |
| PlaylistsApi | `CreatePlaylistDto`, `PlaylistCreationResult`, `PlaylistDto`, `PlaylistUserPermissions`, `UpdatePlaylistDto`, `UpdatePlaylistUserDto` | — |
| UserApi | `ForgotPasswordAction`, `ForgotPasswordDto`, `ForgotPasswordPinDto`, `ForgotPasswordResult`, `PinRedeemResult`, `UpdateUserPassword` | — |
| UserDataApi | `UpdateUserItemDataDto` | — |
| UserViewsApi | `SpecialViewOptionDto` | — |
| DisplayPreferencesApi | `DisplayPreferencesDto`, `ScrollDirection` | — |
| QuickConnectApi | `QuickConnectDto`, `QuickConnectResult` | UserApi in `UserModels.ts` `AuthenticationResult` |
| SessionApi | `GeneralCommand`, `MessageCommand`, `PlayCommand`, `PlaystateCommand` | — |
| MediaInfoApi | `LiveStreamResponse`, `OpenLiveStreamDto` | — |
| StreamingApi | — | — |
| MediaSegmentsApi | `MediaSegmentDto`, `MediaSegmentDtoQueryResult`, `MediaSegmentType` | — |
| TrickplayApi | — | — |
| SubtitlesApi | `FontFile`, `RemoteSubtitleInfo`, `UploadSubtitleDto` | — |
| LyricsApi | `LyricDto`, `LyricLine`, `LyricLineCue`, `LyricMetadata`, `RemoteLyricInfoDto` | — |
| ImageApi | `ImageInfo`, `ImageProviderInfo`, `RatingType`, `RemoteImageInfo`, `RemoteImageResult` | ImageApi in `ImageModels.ts` `ImageFormat` |
| BrandingApi | — | — |
| LibraryApi | `ItemCounts`, `LibraryOptionInfoDto`, `LibraryOptionsResultDto`, `LibraryTypeOptionsDto`, `MediaUpdateInfoDto`, `MediaUpdateInfoPathDto`, `MetadataRefreshMode` | — |
| LibraryStructureApi | `AddVirtualFolderDto`, `MediaPathDto`, `UpdateLibraryOptionsDto`, `UpdateMediaPathRequestDto` | LibraryStructureApi in `LibraryStructureModels.ts` `CollectionTypeOptions`, `EmbeddedSubtitleOptions`, `LibraryOptions`, `MediaPathInfo`, `TypeOptions` |
| AuthenticationApi | — | — |
| DevicesApi | `DeviceOptionsDto` | DevicesApi in `DeviceModels.ts` `DeviceInfoDto` |
| MetadataApi | `AlbumInfo`, `AlbumInfoRemoteSearchQuery`, `ArtistInfo`, `ArtistInfoRemoteSearchQuery`, `BookInfo`, `BookInfoRemoteSearchQuery`, `BoxSetInfo`, `BoxSetInfoRemoteSearchQuery`, `ExternalIdInfo`, `ExternalIdMediaType`, `MetadataEditorInfo`, `MovieInfo`, `MovieInfoRemoteSearchQuery`, `MusicVideoInfo`, `MusicVideoInfoRemoteSearchQuery`, `PersonLookupInfo`, `PersonLookupInfoRemoteSearchQuery`, `RemoteSearchResult`, `SeriesInfo`, `SeriesInfoRemoteSearchQuery`, `SongInfo`, `TrailerInfo`, `TrailerInfoRemoteSearchQuery` | LocalizationApi in `LocalizationModels.ts` `CountryInfo`, `CultureDto`, `ParentalRating`, `ParentalRatingScore` |
| LiveTvConfigurationApi | `ChannelMappingOptionsDto`, `ListingsProviderInfo`, `SetChannelMappingDto`, `TunerChannelMapping`, `TunerHostInfo` | — |
| SystemApi | `ActivityLogEntry`, `ActivityLogEntryQueryResult`, `ActivityLogSortBy`, `ClientLogDocumentResponseDto`, `EndPointInfo`, `LogLevel`, `UtcTimeResponse` | SystemApi in `SystemModels.ts` `MetadataOptions` |
| PluginsApi | `BasePluginConfiguration`, `ConfigurationPageInfo`, `PluginInfo`, `PluginStatus` | SystemApi in `SystemModels.ts` `PackageInfo`, `RepositoryInfo`, `VersionInfo` |
| ScheduledTasksApi | `TaskCompletionStatus`, `TaskInfo`, `TaskResult`, `TaskState`, `TaskTriggerInfo`, `TaskTriggerInfoType` | — |
| StartupApi | `StartupUserDto` | — |
| LiveTvApi | `GetProgramsDto`, `GuideInfo`, `LiveTvInfo`, `LiveTvServiceInfo`, `LiveTvServiceStatus` | — |
| LiveTvRecordingsApi | `DayPattern`, `KeepUntil`, `RecordingStatus`, `SeriesTimerInfoDto`, `SeriesTimerInfoDtoQueryResult`, `TimerInfoDto`, `TimerInfoDtoQueryResult` | — |
| ChannelsApi | `ChannelFeatures`, `ChannelItemSortField`, `ChannelMediaContentType`, `ChannelMediaType` | — |
| SyncPlayApi | `BufferRequestDto`, `GroupInfoDto`, `GroupQueueMode`, `GroupRepeatMode`, `GroupShuffleMode`, `GroupStateType`, `IgnoreWaitRequestDto`, `JoinGroupRequestDto`, `MovePlaylistItemRequestDto`, `NewGroupRequestDto`, `NextItemRequestDto`, `PingRequestDto`, `PlayRequestDto`, `PreviousItemRequestDto`, `QueueRequestDto`, `ReadyRequestDto`, `RemoveFromPlaylistRequestDto`, `SeekRequestDto`, `SetPlaylistItemRequestDto`, `SetRepeatModeRequestDto`, `SetShuffleModeRequestDto` | — |

## Audit appendix

These operations account for the difference between the 296 route gaps and the 276 operations addressed across both stages. Both deprecated startup-user GET routes share the same action. [Startup controller](https://fossies.org/linux/misc/jellyfin-12.4.tar.gz/jellyfin-12.4/Jellyfin.Api/Controllers/StartupController.cs#l109)

| Method and path | OpenAPI operation | Tag | Exclusion reason |
| --- | --- | --- | --- |
| GET `/Trailers` | `GetTrailers` | Trailer | Deprecated in OpenAPI |
| GET `/Items/Filters` | `GetQueryFiltersLegacy` | Filter | Legacy filter route |
| GET `/Artists` | `GetArtists` | Artist | Deprecated in OpenAPI |
| GET `/Artists/{name}` | `GetArtistByName` | Artist | Deprecated in OpenAPI |
| GET `/Artists/AlbumArtists` | `GetAlbumArtists` | Artist | Deprecated in OpenAPI |
| GET `/MusicGenres/{genreName}` | `GetMusicGenre` | MusicGenre | Deprecated in OpenAPI |
| GET `/MusicGenres/{name}/InstantMix` | `GetInstantMixFromMusicGenreByName` | InstantMix | Deprecated in OpenAPI |
| GET `/MusicGenres/InstantMix` | `GetInstantMixFromMusicGenreById` | InstantMix | Deprecated in OpenAPI |
| GET `/Branding/Css.css` | `GetBrandingCss_2` | Branding | Shared-handler alias |
| GET `/Albums/{itemId}/Similar` | `GetSimilarAlbums` | Library | Shared-handler alias |
| GET `/Artists/{itemId}/Similar` | `GetSimilarArtists` | Library | Shared-handler alias |
| GET `/Movies/{itemId}/Similar` | `GetSimilarMovies` | Library | Shared-handler alias |
| GET `/Shows/{itemId}/Similar` | `GetSimilarShows` | Library | Shared-handler alias |
| GET `/Trailers/{itemId}/Similar` | `GetSimilarTrailers` | Library | Shared-handler alias |
| GET `/LiveTv/Tuners/Discvover` | `DiscvoverTuners` | LiveTv | Shared-handler alias |
| GET `/Startup/Configuration` | `GetStartupConfiguration` | Startup | Deprecated in OpenAPI |
| POST `/Startup/Configuration` | `UpdateInitialConfiguration` | Startup | Deprecated in OpenAPI |
| GET `/Startup/FirstUser` | `GetFirstUser_2` | Startup | Deprecated in OpenAPI |
| POST `/Startup/RemoteAccess` | `SetRemoteAccess` | Startup | Deprecated in OpenAPI |
| GET `/Startup/User` | `GetFirstUser` | Startup | Deprecated in OpenAPI |
