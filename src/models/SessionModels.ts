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
