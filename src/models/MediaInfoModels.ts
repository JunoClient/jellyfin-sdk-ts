import type {
  DeviceProfile,
  MediaStreamProtocol,
  SubtitleDeliveryMethod,
} from "./DevicesModels";

export interface PlaybackInfoDto {
  UserId?: string | null;
  MaxStreamingBitrate?: number | null;
  StartTimeTicks?: number | null;
  AudioStreamIndex?: number | null;
  SubtitleStreamIndex?: number | null;
  MaxAudioChannels?: number | null;
  MediaSourceId?: string | null;
  LiveStreamId?: string | null;
  DeviceProfile?: DeviceProfile | null;
  EnableDirectPlay?: boolean | null;
  EnableDirectStream?: boolean | null;
  EnableTranscoding?: boolean | null;
  AllowVideoStreamCopy?: boolean | null;
  AllowAudioStreamCopy?: boolean | null;
  AutoOpenLiveStream?: boolean | null;
  AlwaysBurnInSubtitleWhenTranscoding?: boolean | null;
}

export interface PlaybackInfoResponse {
  MediaSources?: MediaSourceInfo[];
  PlaySessionId?: string | null;
  ErrorCode?: PlaybackErrorCode | null;
}

export interface LiveStreamResponse {
  MediaSource?: MediaSourceInfo;
}

export interface OpenLiveStreamDto {
  OpenToken?: string | null;
  UserId?: string | null;
  PlaySessionId?: string | null;
  MaxStreamingBitrate?: number | null;
  StartTimeTicks?: number | null;
  AudioStreamIndex?: number | null;
  SubtitleStreamIndex?: number | null;
  MaxAudioChannels?: number | null;
  ItemId?: string | null;
  EnableDirectPlay?: boolean | null;
  EnableDirectStream?: boolean | null;
  AlwaysBurnInSubtitleWhenTranscoding?: boolean | null;
  DeviceProfile?: DeviceProfile | null;
  DirectPlayProtocols?: MediaProtocol[];
}

export interface MediaSourceInfo {
  Protocol?: MediaProtocol;
  Id?: string | null;
  Path?: string | null;
  EncoderPath?: string | null;
  EncoderProtocol?: MediaProtocol | null;
  Type?: MediaSourceType;
  Container?: string | null;
  Size?: number | null;
  Name?: string | null;
  IsRemote?: boolean;
  ETag?: string | null;
  RunTimeTicks?: number | null;
  ReadAtNativeFramerate?: boolean;
  IgnoreDts?: boolean;
  IgnoreIndex?: boolean;
  GenPtsInput?: boolean;
  SupportsTranscoding?: boolean;
  SupportsDirectStream?: boolean;
  SupportsDirectPlay?: boolean;
  IsInfiniteStream?: boolean;
  UseMostCompatibleTranscodingProfile?: boolean;
  RequiresOpening?: boolean;
  OpenToken?: string | null;
  RequiresClosing?: boolean;
  LiveStreamId?: string | null;
  BufferMs?: number | null;
  RequiresLooping?: boolean;
  SupportsProbing?: boolean;
  VideoType?: VideoType | null;
  IsoType?: IsoType | null;
  Video3DFormat?: Video3DFormat | null;
  MediaStreams?: MediaStream[] | null;
  MediaAttachments?: MediaAttachment[] | null;
  Formats?: string[] | null;
  Bitrate?: number | null;
  FallbackMaxStreamingBitrate?: number | null;
  Timestamp?: TransportStreamTimestamp | null;
  RequiredHttpHeaders?: Record<string, string | null> | null;
  TranscodingUrl?: string | null;
  TranscodingSubProtocol?: MediaStreamProtocol;
  TranscodingContainer?: string | null;
  AnalyzeDurationMs?: number | null;
  DefaultAudioStreamIndex?: number | null;
  DefaultSubtitleStreamIndex?: number | null;
  HasSegments?: boolean;
}

export type MediaProtocol =
  "File" | "Http" | "Rtmp" | "Rtsp" | "Udp" | "Rtp" | "Ftp";

export type MediaSourceType = "Default" | "Grouping" | "Placeholder";

export type VideoType = "VideoFile" | "Iso" | "Dvd" | "BluRay";

export type IsoType = "Dvd" | "BluRay";

export type Video3DFormat =
  | "HalfSideBySide"
  | "FullSideBySide"
  | "FullTopAndBottom"
  | "HalfTopAndBottom"
  | "MVC";

export interface MediaStream {
  Codec?: string | null;
  CodecTag?: string | null;
  Language?: string | null;
  ColorRange?: string | null;
  ColorSpace?: string | null;
  ColorTransfer?: string | null;
  ColorPrimaries?: string | null;
  DvVersionMajor?: number | null;
  DvVersionMinor?: number | null;
  DvProfile?: number | null;
  DvLevel?: number | null;
  RpuPresentFlag?: number | null;
  ElPresentFlag?: number | null;
  BlPresentFlag?: number | null;
  DvBlSignalCompatibilityId?: number | null;
  Rotation?: number | null;
  Comment?: string | null;
  TimeBase?: string | null;
  CodecTimeBase?: string | null;
  Title?: string | null;
  Hdr10PlusPresentFlag?: boolean | null;
  VideoRange?: VideoRange;
  VideoRangeType?: VideoRangeType;
  VideoDoViTitle?: string | null;
  AudioSpatialFormat?: AudioSpatialFormat;
  LocalizedUndefined?: string | null;
  LocalizedDefault?: string | null;
  LocalizedForced?: string | null;
  LocalizedExternal?: string | null;
  LocalizedHearingImpaired?: string | null;
  LocalizedLanguage?: string | null;
  LocalizedOriginal?: string | null;
  DisplayTitle?: string | null;
  NalLengthSize?: string | null;
  IsInterlaced?: boolean;
  IsAVC?: boolean | null;
  ChannelLayout?: string | null;
  BitRate?: number | null;
  BitDepth?: number | null;
  RefFrames?: number | null;
  PacketLength?: number | null;
  Channels?: number | null;
  SampleRate?: number | null;
  IsDefault?: boolean;
  IsForced?: boolean;
  IsHearingImpaired?: boolean;
  IsOriginal?: boolean;
  Height?: number | null;
  Width?: number | null;
  AverageFrameRate?: number | null;
  RealFrameRate?: number | null;
  ReferenceFrameRate?: number | null;
  Profile?: string | null;
  Type?: MediaStreamType;
  AspectRatio?: string | null;
  Index?: number;
  Score?: number | null;
  IsExternal?: boolean;
  DeliveryMethod?: SubtitleDeliveryMethod | null;
  DeliveryUrl?: string | null;
  IsExternalUrl?: boolean | null;
  IsTextSubtitleStream?: boolean;
  SupportsExternalStream?: boolean;
  Path?: string | null;
  PixelFormat?: string | null;
  Level?: number | null;
  IsAnamorphic?: boolean | null;
}

export type VideoRange = "Unknown" | "SDR" | "HDR";

export type VideoRangeType =
  | "Unknown"
  | "SDR"
  | "HDR10"
  | "HLG"
  | "DOVI"
  | "DOVIWithHDR10"
  | "DOVIWithHLG"
  | "DOVIWithSDR"
  | "DOVIWithEL"
  | "DOVIWithHDR10Plus"
  | "DOVIWithELHDR10Plus"
  | "DOVIInvalid"
  | "HDR10Plus";

export type AudioSpatialFormat = "None" | "DolbyAtmos" | "DTSX";

export type MediaStreamType =
  "Audio" | "Video" | "Subtitle" | "EmbeddedImage" | "Data" | "Lyric";

export interface MediaAttachment {
  Codec?: string | null;
  CodecTag?: string | null;
  Comment?: string | null;
  Index?: number;
  FileName?: string | null;
  MimeType?: string | null;
  DeliveryUrl?: string | null;
}

export type TransportStreamTimestamp = "None" | "Zero" | "Valid";

export type PlaybackErrorCode =
  "NotAllowed" | "NoCompatibleStream" | "RateLimitExceeded";
