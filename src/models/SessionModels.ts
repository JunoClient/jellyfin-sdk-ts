import type { EnumValue } from "./Shared";

import type { ClientCapabilitiesDto, GeneralCommandType } from "./DeviceModels";
import type { BaseItemDto, MediaType } from "./ItemsModels";
import type {
  PlaybackOrder,
  PlayMethod,
  QueueItem,
  RepeatMode,
} from "./PlaybackModels";

export interface SessionInfoDto {
  PlayState?: PlayerStateInfo;
  AdditionalUsers?: SessionUserInfo[];
  Capabilities?: ClientCapabilitiesDto;
  RemoteEndPoint?: string;
  PlayableMediaTypes: MediaType[];
  Id?: string;
  UserId: string;
  UserName?: string;
  Client?: string;
  LastActivityDate: string;
  LastPlaybackCheckIn: string;
  LastPausedDate?: string;
  DeviceName?: string;
  DeviceType?: string;
  NowPlayingItem?: BaseItemDto;
  NowViewingItem?: BaseItemDto;
  DeviceId?: string;
  ApplicationVersion?: string;
  TranscodingInfo?: TranscodingInfo;
  IsActive: boolean;
  SupportsMediaControl: boolean;
  SupportsRemoteControl: boolean;
  NowPlayingQueue?: QueueItem[];
  HasCustomDeviceName: boolean;
  PlaylistItemId?: string;
  ServerId?: string;
  UserPrimaryImageTag?: string;
  SupportedCommands: GeneralCommandType[];
}

export interface PlayerStateInfo {
  PositionTicks?: number;
  CanSeek: boolean;
  IsPaused: boolean;
  IsMuted: boolean;
  VolumeLevel?: number;
  AudioStreamIndex?: number;
  SubtitleStreamIndex?: number;
  MediaSourceId?: string;
  PlayMethod?: PlayMethod;
  RepeatMode: RepeatMode;
  PlaybackOrder: PlaybackOrder;
  LiveStreamId?: string;
}

export interface TranscodingInfo {
  AudioCodec?: string;
  VideoCodec?: string;
  Container?: string;
  IsVideoDirect: boolean;
  IsAudioDirect: boolean;
  Bitrate?: number;
  Framerate?: number;
  CompletionPercentage?: number;
  Width?: number;
  Height?: number;
  AudioChannels?: number;
  HardwareAccelerationType?: HardwareAccelerationType;
  TranscodeReasons: TranscodeReason[];
}

export interface SessionUserInfo {
  UserId: string;
  UserName?: string;
}

export interface GeneralCommand {
  Name?: GeneralCommandType;
  ControllingUserId?: string;
  Arguments?: Record<string, string>;
}

export interface MessageCommand {
  Header?: string | null;
  Text: string;
  TimeoutMs?: number | null;
}

export const PlayCommand = {
  PlayNow: "PlayNow",
  PlayNext: "PlayNext",
  PlayLast: "PlayLast",
  PlayInstantMix: "PlayInstantMix",
  PlayShuffle: "PlayShuffle",
} as const;

export type PlayCommand = EnumValue<typeof PlayCommand>;

export const PlaystateCommand = {
  Stop: "Stop",
  Pause: "Pause",
  Unpause: "Unpause",
  NextTrack: "NextTrack",
  PreviousTrack: "PreviousTrack",
  Seek: "Seek",
  Rewind: "Rewind",
  FastForward: "FastForward",
  PlayPause: "PlayPause",
} as const;

export type PlaystateCommand = EnumValue<typeof PlaystateCommand>;

export const HardwareAccelerationType = {
  None: "none",
  Amf: "amf",
  Qsv: "qsv",
  Nvenc: "nvenc",
  V4l2m2m: "v4l2m2m",
  Vaapi: "vaapi",
  VideoToolbox: "videotoolbox",
  Rkmpp: "rkmpp",
} as const;

export type HardwareAccelerationType = EnumValue<
  typeof HardwareAccelerationType
>;

export const TranscodeReason = {
  ContainerNotSupported: "ContainerNotSupported",
  VideoCodecNotSupported: "VideoCodecNotSupported",
  AudioCodecNotSupported: "AudioCodecNotSupported",
  SubtitleCodecNotSupported: "SubtitleCodecNotSupported",
  AudioIsExternal: "AudioIsExternal",
  SecondaryAudioNotSupported: "SecondaryAudioNotSupported",
  VideoProfileNotSupported: "VideoProfileNotSupported",
  VideoLevelNotSupported: "VideoLevelNotSupported",
  VideoResolutionNotSupported: "VideoResolutionNotSupported",
  VideoBitDepthNotSupported: "VideoBitDepthNotSupported",
  VideoFramerateNotSupported: "VideoFramerateNotSupported",
  RefFramesNotSupported: "RefFramesNotSupported",
  AnamorphicVideoNotSupported: "AnamorphicVideoNotSupported",
  InterlacedVideoNotSupported: "InterlacedVideoNotSupported",
  AudioChannelsNotSupported: "AudioChannelsNotSupported",
  AudioProfileNotSupported: "AudioProfileNotSupported",
  AudioSampleRateNotSupported: "AudioSampleRateNotSupported",
  AudioBitDepthNotSupported: "AudioBitDepthNotSupported",
  ContainerBitrateExceedsLimit: "ContainerBitrateExceedsLimit",
  VideoBitrateNotSupported: "VideoBitrateNotSupported",
  AudioBitrateNotSupported: "AudioBitrateNotSupported",
  UnknownVideoStreamInfo: "UnknownVideoStreamInfo",
  UnknownAudioStreamInfo: "UnknownAudioStreamInfo",
  DirectPlayError: "DirectPlayError",
  VideoRangeTypeNotSupported: "VideoRangeTypeNotSupported",
  VideoCodecTagNotSupported: "VideoCodecTagNotSupported",
  StreamCountExceedsLimit: "StreamCountExceedsLimit",
  VideoRotationNotSupported: "VideoRotationNotSupported",
} as const;

export type TranscodeReason = EnumValue<typeof TranscodeReason>;
