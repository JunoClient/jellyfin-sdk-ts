import type { MediaType } from "./ItemsModels";

export interface DeviceInfoDto {
  Name?: string | null;
  CustomName?: string | null;
  AccessToken?: string | null;
  Id?: string | null;
  LastUserName?: string | null;
  AppName?: string | null;
  AppVersion?: string | null;
  LastUserId?: string | null;
  DateLastActivity?: string | null;
  Capabilities?: ClientCapabilitiesDto;
  IconUrl?: string | null;
}

export interface ClientCapabilitiesDto {
  PlayableMediaTypes?: MediaType[];
  SupportedCommands?: GeneralCommandType[];
  SupportsMediaControl?: boolean;
  SupportsPersistentIdentifier?: boolean;
  DeviceProfile?: DeviceProfile | null;
  AppStoreUrl?: string | null;
  IconUrl?: string | null;
}

export type GeneralCommandType =
  | "MoveUp"
  | "MoveDown"
  | "MoveLeft"
  | "MoveRight"
  | "PageUp"
  | "PageDown"
  | "PreviousLetter"
  | "NextLetter"
  | "ToggleOsd"
  | "ToggleContextMenu"
  | "Select"
  | "Back"
  | "TakeScreenshot"
  | "SendKey"
  | "SendString"
  | "GoHome"
  | "GoToSettings"
  | "VolumeUp"
  | "VolumeDown"
  | "Mute"
  | "Unmute"
  | "ToggleMute"
  | "SetVolume"
  | "SetAudioStreamIndex"
  | "SetSubtitleStreamIndex"
  | "ToggleFullscreen"
  | "DisplayContent"
  | "GoToSearch"
  | "DisplayMessage"
  | "SetRepeatMode"
  | "ChannelUp"
  | "ChannelDown"
  | "Guide"
  | "ToggleStats"
  | "PlayMediaSource"
  | "PlayTrailers"
  | "SetShuffleQueue"
  | "PlayState"
  | "PlayNext"
  | "ToggleOsdMenu"
  | "Play"
  | "SetMaxStreamingBitrate"
  | "SetPlaybackOrder";

export interface DeviceProfile {
  Name?: string | null;
  Id?: string | null;
  MaxStreamingBitrate?: number | null;
  MaxStaticBitrate?: number | null;
  MusicStreamingTranscodingBitrate?: number | null;
  MaxStaticMusicBitrate?: number | null;
  DirectPlayProfiles?: DirectPlayProfile[];
  TranscodingProfiles?: TranscodingProfile[];
  ContainerProfiles?: ContainerProfile[];
  CodecProfiles?: CodecProfile[];
  SubtitleProfiles?: SubtitleProfile[];
}

export interface DirectPlayProfile {
  Container?: string;
  AudioCodec?: string | null;
  VideoCodec?: string | null;
  Type?: DlnaProfileType;
}

export type DlnaProfileType =
  "Audio" | "Video" | "Photo" | "Subtitle" | "Lyric";

export interface TranscodingProfile {
  Container?: string;
  Type?: DlnaProfileType;
  VideoCodec?: string;
  AudioCodec?: string;
  Protocol?: MediaStreamProtocol;
  EstimateContentLength?: boolean;
  EnableMpegtsM2TsMode?: boolean;
  TranscodeSeekInfo?: TranscodeSeekInfo;
  CopyTimestamps?: boolean;
  Context?: EncodingContext;
  EnableSubtitlesInManifest?: boolean;
  MaxAudioChannels?: string | null;
  MinSegments?: number;
  SegmentLength?: number;
  BreakOnNonKeyFrames?: boolean | null;
  Conditions?: ProfileCondition[];
  EnableAudioVbrEncoding?: boolean;
}

export type MediaStreamProtocol = "http" | "hls";

export type TranscodeSeekInfo = "Auto" | "Bytes";

export type EncodingContext = "Streaming" | "Static";

export interface ProfileCondition {
  Condition?: ProfileConditionType;
  Property?: ProfileConditionValue;
  Value?: string | null;
  IsRequired?: boolean;
}

export type ProfileConditionType =
  "Equals" | "NotEquals" | "LessThanEqual" | "GreaterThanEqual" | "EqualsAny";

export type ProfileConditionValue =
  | "AudioChannels"
  | "AudioBitrate"
  | "AudioProfile"
  | "Width"
  | "Height"
  | "Has64BitOffsets"
  | "PacketLength"
  | "VideoBitDepth"
  | "VideoBitrate"
  | "VideoFramerate"
  | "VideoLevel"
  | "VideoProfile"
  | "VideoTimestamp"
  | "IsAnamorphic"
  | "RefFrames"
  | "NumAudioStreams"
  | "NumVideoStreams"
  | "IsSecondaryAudio"
  | "VideoCodecTag"
  | "IsAvc"
  | "IsInterlaced"
  | "AudioSampleRate"
  | "AudioBitDepth"
  | "VideoRangeType"
  | "NumStreams"
  | "VideoRotation";

export interface ContainerProfile {
  Type?: DlnaProfileType;
  Conditions?: ProfileCondition[];
  Container?: string | null;
  SubContainer?: string | null;
}

export interface CodecProfile {
  Type?: CodecType;
  Conditions?: ProfileCondition[];
  ApplyConditions?: ProfileCondition[];
  Codec?: string | null;
  Container?: string | null;
  SubContainer?: string | null;
}

export type CodecType = "Video" | "VideoAudio" | "Audio";

export interface SubtitleProfile {
  Format?: string | null;
  Method?: SubtitleDeliveryMethod;
  DidlMode?: string | null;
  Language?: string | null;
  Container?: string | null;
}

export type SubtitleDeliveryMethod =
  "Encode" | "Embed" | "External" | "Hls" | "Drop";

export interface DeviceOptionsDto {
  Id?: number;
  DeviceId?: string | null;
  CustomName?: string | null;
}
