import type { EnumValue } from "./Shared";

import type { BaseItemDto } from "./ItemsModels";

export interface PlaybackProgressInfo {
  CanSeek?: boolean;
  Item?: BaseItemDto | null;
  ItemId?: string;
  SessionId?: string | null;
  MediaSourceId?: string | null;
  AudioStreamIndex?: number | null;
  SubtitleStreamIndex?: number | null;
  IsPaused?: boolean;
  IsMuted?: boolean;
  PositionTicks?: number | null;
  PlaybackStartTimeTicks?: number | null;
  VolumeLevel?: number | null;
  Brightness?: number | null;
  AspectRatio?: string | null;
  PlayMethod?: PlayMethod;
  LiveStreamId?: string | null;
  PlaySessionId?: string | null;
  RepeatMode?: RepeatMode;
  PlaybackOrder?: PlaybackOrder;
  NowPlayingQueue?: QueueItem[] | null;
  PlaylistItemId?: string | null;
}

export interface PlaybackStartInfo {
  CanSeek?: boolean;
  Item?: BaseItemDto | null;
  ItemId?: string;
  SessionId?: string | null;
  MediaSourceId?: string | null;
  AudioStreamIndex?: number | null;
  SubtitleStreamIndex?: number | null;
  IsPaused?: boolean;
  IsMuted?: boolean;
  PositionTicks?: number | null;
  PlaybackStartTimeTicks?: number | null;
  VolumeLevel?: number | null;
  Brightness?: number | null;
  AspectRatio?: string | null;
  PlayMethod?: PlayMethod;
  LiveStreamId?: string | null;
  PlaySessionId?: string | null;
  RepeatMode?: RepeatMode;
  PlaybackOrder?: PlaybackOrder;
  NowPlayingQueue?: QueueItem[] | null;
  PlaylistItemId?: string | null;
}

export interface PlaybackStopInfo {
  Item?: BaseItemDto | null;
  ItemId?: string;
  SessionId?: string | null;
  MediaSourceId?: string | null;
  PositionTicks?: number | null;
  LiveStreamId?: string | null;
  PlaySessionId?: string | null;
  Failed?: boolean;
  NextMediaType?: string | null;
  PlaylistItemId?: string | null;
  NowPlayingQueue?: QueueItem[] | null;
}

export const PlayMethod = {
  Transcode: "Transcode",
  DirectStream: "DirectStream",
  DirectPlay: "DirectPlay",
} as const;

export type PlayMethod = EnumValue<typeof PlayMethod>;

export const RepeatMode = {
  RepeatNone: "RepeatNone",
  RepeatAll: "RepeatAll",
  RepeatOne: "RepeatOne",
} as const;

export type RepeatMode = EnumValue<typeof RepeatMode>;

export const PlaybackOrder = {
  Default: "Default",
  Shuffle: "Shuffle",
} as const;

export type PlaybackOrder = EnumValue<typeof PlaybackOrder>;

export interface QueueItem {
  Id?: string;
  PlaylistItemId?: string | null;
}
