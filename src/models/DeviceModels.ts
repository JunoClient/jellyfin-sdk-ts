import type { EnumValue } from "./Shared";

import type { MediaType } from "./ItemsModels";

export interface DeviceInfoDto {
  Name?: string;
  CustomName?: string;
  AccessToken?: string;
  Id?: string;
  LastUserName?: string;
  AppName?: string;
  AppVersion?: string;
  LastUserId?: string | null;
  DateLastActivity?: string;
  Capabilities?: ClientCapabilitiesDto;
  IconUrl?: string;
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

export const GeneralCommandType = {
  MoveUp: "MoveUp",
  MoveDown: "MoveDown",
  MoveLeft: "MoveLeft",
  MoveRight: "MoveRight",
  PageUp: "PageUp",
  PageDown: "PageDown",
  PreviousLetter: "PreviousLetter",
  NextLetter: "NextLetter",
  ToggleOsd: "ToggleOsd",
  ToggleContextMenu: "ToggleContextMenu",
  Select: "Select",
  Back: "Back",
  TakeScreenshot: "TakeScreenshot",
  SendKey: "SendKey",
  SendString: "SendString",
  GoHome: "GoHome",
  GoToSettings: "GoToSettings",
  VolumeUp: "VolumeUp",
  VolumeDown: "VolumeDown",
  Mute: "Mute",
  Unmute: "Unmute",
  ToggleMute: "ToggleMute",
  SetVolume: "SetVolume",
  SetAudioStreamIndex: "SetAudioStreamIndex",
  SetSubtitleStreamIndex: "SetSubtitleStreamIndex",
  ToggleFullscreen: "ToggleFullscreen",
  DisplayContent: "DisplayContent",
  GoToSearch: "GoToSearch",
  DisplayMessage: "DisplayMessage",
  SetRepeatMode: "SetRepeatMode",
  ChannelUp: "ChannelUp",
  ChannelDown: "ChannelDown",
  Guide: "Guide",
  ToggleStats: "ToggleStats",
  PlayMediaSource: "PlayMediaSource",
  PlayTrailers: "PlayTrailers",
  SetShuffleQueue: "SetShuffleQueue",
  PlayState: "PlayState",
  PlayNext: "PlayNext",
  ToggleOsdMenu: "ToggleOsdMenu",
  Play: "Play",
  SetMaxStreamingBitrate: "SetMaxStreamingBitrate",
  SetPlaybackOrder: "SetPlaybackOrder",
} as const;

export type GeneralCommandType = EnumValue<typeof GeneralCommandType>;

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

export const DlnaProfileType = {
  Audio: "Audio",
  Video: "Video",
  Photo: "Photo",
  Subtitle: "Subtitle",
  Lyric: "Lyric",
} as const;

export type DlnaProfileType = EnumValue<typeof DlnaProfileType>;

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

export const MediaStreamProtocol = {
  Http: "http",
  Hls: "hls",
} as const;

export type MediaStreamProtocol = EnumValue<typeof MediaStreamProtocol>;

export const TranscodeSeekInfo = {
  Auto: "Auto",
  Bytes: "Bytes",
} as const;

export type TranscodeSeekInfo = EnumValue<typeof TranscodeSeekInfo>;

export const EncodingContext = {
  Streaming: "Streaming",
  Static: "Static",
} as const;

export type EncodingContext = EnumValue<typeof EncodingContext>;

export interface ProfileCondition {
  Condition?: ProfileConditionType;
  Property?: ProfileConditionValue;
  Value?: string | null;
  IsRequired?: boolean;
}

export const ProfileConditionType = {
  Equals: "Equals",
  NotEquals: "NotEquals",
  LessThanEqual: "LessThanEqual",
  GreaterThanEqual: "GreaterThanEqual",
  EqualsAny: "EqualsAny",
} as const;

export type ProfileConditionType = EnumValue<typeof ProfileConditionType>;

export const ProfileConditionValue = {
  AudioChannels: "AudioChannels",
  AudioBitrate: "AudioBitrate",
  AudioProfile: "AudioProfile",
  Width: "Width",
  Height: "Height",
  Has64BitOffsets: "Has64BitOffsets",
  PacketLength: "PacketLength",
  VideoBitDepth: "VideoBitDepth",
  VideoBitrate: "VideoBitrate",
  VideoFramerate: "VideoFramerate",
  VideoLevel: "VideoLevel",
  VideoProfile: "VideoProfile",
  VideoTimestamp: "VideoTimestamp",
  IsAnamorphic: "IsAnamorphic",
  RefFrames: "RefFrames",
  NumAudioStreams: "NumAudioStreams",
  NumVideoStreams: "NumVideoStreams",
  IsSecondaryAudio: "IsSecondaryAudio",
  VideoCodecTag: "VideoCodecTag",
  IsAvc: "IsAvc",
  IsInterlaced: "IsInterlaced",
  AudioSampleRate: "AudioSampleRate",
  AudioBitDepth: "AudioBitDepth",
  VideoRangeType: "VideoRangeType",
  NumStreams: "NumStreams",
  VideoRotation: "VideoRotation",
} as const;

export type ProfileConditionValue = EnumValue<typeof ProfileConditionValue>;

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

export const CodecType = {
  Video: "Video",
  VideoAudio: "VideoAudio",
  Audio: "Audio",
} as const;

export type CodecType = EnumValue<typeof CodecType>;

export interface SubtitleProfile {
  Format?: string | null;
  Method?: SubtitleDeliveryMethod;
  DidlMode?: string | null;
  Language?: string | null;
  Container?: string | null;
}

export const SubtitleDeliveryMethod = {
  Encode: "Encode",
  Embed: "Embed",
  External: "External",
  Hls: "Hls",
  Drop: "Drop",
} as const;

export type SubtitleDeliveryMethod = EnumValue<typeof SubtitleDeliveryMethod>;

export interface DeviceOptionsDto {
  Id?: number;
  DeviceId?: string | null;
  CustomName?: string | null;
}
