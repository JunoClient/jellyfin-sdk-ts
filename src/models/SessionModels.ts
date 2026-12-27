import type {
  ClientCapabilitiesDto,
  GeneralCommandType,
} from "./DevicesModels";
import type { BaseItemDto, MediaType } from "./ItemsModels";
import type {
  PlaybackOrder,
  PlayMethod,
  QueueItem,
  RepeatMode,
} from "./PlaystateModels";

export interface SessionInfoDto {
  PlayState?: PlayerStateInfo | null;
  AdditionalUsers?: SessionUserInfo[] | null;
  Capabilities?: ClientCapabilitiesDto | null;
  RemoteEndPoint?: string | null;
  PlayableMediaTypes?: MediaType[];
  Id?: string | null;
  UserId?: string;
  UserName?: string | null;
  Client?: string | null;
  LastActivityDate?: string;
  LastPlaybackCheckIn?: string;
  LastPausedDate?: string | null;
  DeviceName?: string | null;
  DeviceType?: string | null;
  NowPlayingItem?: BaseItemDto | null;
  NowViewingItem?: BaseItemDto | null;
  DeviceId?: string | null;
  ApplicationVersion?: string | null;
  TranscodingInfo?: TranscodingInfo | null;
  IsActive?: boolean;
  SupportsMediaControl?: boolean;
  SupportsRemoteControl?: boolean;
  NowPlayingQueue?: QueueItem[] | null;
  HasCustomDeviceName?: boolean;
  PlaylistItemId?: string | null;
  ServerId?: string | null;
  UserPrimaryImageTag?: string | null;
  SupportedCommands?: GeneralCommandType[];
}

export interface PlayerStateInfo {
  PositionTicks?: number | null;
  CanSeek?: boolean;
  IsPaused?: boolean;
  IsMuted?: boolean;
  VolumeLevel?: number | null;
  AudioStreamIndex?: number | null;
  SubtitleStreamIndex?: number | null;
  MediaSourceId?: string | null;
  PlayMethod?: PlayMethod | null;
  RepeatMode?: RepeatMode;
  PlaybackOrder?: PlaybackOrder;
  LiveStreamId?: string | null;
}

export interface TranscodingInfo {
  AudioCodec?: string | null;
  VideoCodec?: string | null;
  Container?: string | null;
  IsVideoDirect?: boolean;
  IsAudioDirect?: boolean;
  Bitrate?: number | null;
  Framerate?: number | null;
  CompletionPercentage?: number | null;
  Width?: number | null;
  Height?: number | null;
  AudioChannels?: number | null;
  HardwareAccelerationType?: HardwareAccelerationType | null;
  TranscodeReasons?: TranscodeReason[];
}

export interface SessionUserInfo {
  UserId?: string;
  UserName?: string | null;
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

export type PlayCommand =
  "PlayNow" | "PlayNext" | "PlayLast" | "PlayInstantMix" | "PlayShuffle";

export type PlaystateCommand =
  | "Stop"
  | "Pause"
  | "Unpause"
  | "NextTrack"
  | "PreviousTrack"
  | "Seek"
  | "Rewind"
  | "FastForward"
  | "PlayPause";

export type HardwareAccelerationType =
  | "none"
  | "amf"
  | "qsv"
  | "nvenc"
  | "v4l2m2m"
  | "vaapi"
  | "videotoolbox"
  | "rkmpp";

export type TranscodeReason =
  | "ContainerNotSupported"
  | "VideoCodecNotSupported"
  | "AudioCodecNotSupported"
  | "SubtitleCodecNotSupported"
  | "AudioIsExternal"
  | "SecondaryAudioNotSupported"
  | "VideoProfileNotSupported"
  | "VideoLevelNotSupported"
  | "VideoResolutionNotSupported"
  | "VideoBitDepthNotSupported"
  | "VideoFramerateNotSupported"
  | "RefFramesNotSupported"
  | "AnamorphicVideoNotSupported"
  | "InterlacedVideoNotSupported"
  | "AudioChannelsNotSupported"
  | "AudioProfileNotSupported"
  | "AudioSampleRateNotSupported"
  | "AudioBitDepthNotSupported"
  | "ContainerBitrateExceedsLimit"
  | "VideoBitrateNotSupported"
  | "AudioBitrateNotSupported"
  | "UnknownVideoStreamInfo"
  | "UnknownAudioStreamInfo"
  | "DirectPlayError"
  | "VideoRangeTypeNotSupported"
  | "VideoCodecTagNotSupported"
  | "StreamCountExceedsLimit"
  | "VideoRotationNotSupported";
