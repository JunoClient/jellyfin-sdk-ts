import type { EnumValue } from "./Shared";

import type {
  DeviceProfile,
  MediaStreamProtocol,
  SubtitleDeliveryMethod,
} from "./DeviceModels";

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
  MediaSources: MediaSourceInfo[];
  PlaySessionId?: string;
  ErrorCode?: PlaybackErrorCode;
}

export interface LiveStreamResponse {
  MediaSource: MediaSourceInfo;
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

export const MediaProtocol = {
  File: "File",
  Http: "Http",
  Rtmp: "Rtmp",
  Rtsp: "Rtsp",
  Udp: "Udp",
  Rtp: "Rtp",
  Ftp: "Ftp",
} as const;

export type MediaProtocol = EnumValue<typeof MediaProtocol>;

export const MediaSourceType = {
  Default: "Default",
  Grouping: "Grouping",
  Placeholder: "Placeholder",
} as const;

export type MediaSourceType = EnumValue<typeof MediaSourceType>;

export const VideoType = {
  VideoFile: "VideoFile",
  Iso: "Iso",
  Dvd: "Dvd",
  BluRay: "BluRay",
} as const;

export type VideoType = EnumValue<typeof VideoType>;

export const IsoType = {
  Dvd: "Dvd",
  BluRay: "BluRay",
} as const;

export type IsoType = EnumValue<typeof IsoType>;

export const Video3DFormat = {
  HalfSideBySide: "HalfSideBySide",
  FullSideBySide: "FullSideBySide",
  FullTopAndBottom: "FullTopAndBottom",
  HalfTopAndBottom: "HalfTopAndBottom",
  MVC: "MVC",
} as const;

export type Video3DFormat = EnumValue<typeof Video3DFormat>;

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

export const VideoRange = {
  Unknown: "Unknown",
  SDR: "SDR",
  HDR: "HDR",
} as const;

export type VideoRange = EnumValue<typeof VideoRange>;

export const VideoRangeType = {
  Unknown: "Unknown",
  SDR: "SDR",
  HDR10: "HDR10",
  HLG: "HLG",
  DOVI: "DOVI",
  DOVIWithHDR10: "DOVIWithHDR10",
  DOVIWithHLG: "DOVIWithHLG",
  DOVIWithSDR: "DOVIWithSDR",
  DOVIWithEL: "DOVIWithEL",
  DOVIWithHDR10Plus: "DOVIWithHDR10Plus",
  DOVIWithELHDR10Plus: "DOVIWithELHDR10Plus",
  DOVIInvalid: "DOVIInvalid",
  HDR10Plus: "HDR10Plus",
} as const;

export type VideoRangeType = EnumValue<typeof VideoRangeType>;

export const AudioSpatialFormat = {
  None: "None",
  DolbyAtmos: "DolbyAtmos",
  DTSX: "DTSX",
} as const;

export type AudioSpatialFormat = EnumValue<typeof AudioSpatialFormat>;

export const MediaStreamType = {
  Audio: "Audio",
  Video: "Video",
  Subtitle: "Subtitle",
  EmbeddedImage: "EmbeddedImage",
  Data: "Data",
  Lyric: "Lyric",
} as const;

export type MediaStreamType = EnumValue<typeof MediaStreamType>;

export interface MediaAttachment {
  Codec?: string | null;
  CodecTag?: string | null;
  Comment?: string | null;
  Index?: number;
  FileName?: string | null;
  MimeType?: string | null;
  DeliveryUrl?: string | null;
}

export const TransportStreamTimestamp = {
  None: "None",
  Zero: "Zero",
  Valid: "Valid",
} as const;

export type TransportStreamTimestamp = EnumValue<
  typeof TransportStreamTimestamp
>;

export const PlaybackErrorCode = {
  NotAllowed: "NotAllowed",
  NoCompatibleStream: "NoCompatibleStream",
  RateLimitExceeded: "RateLimitExceeded",
} as const;

export type PlaybackErrorCode = EnumValue<typeof PlaybackErrorCode>;
