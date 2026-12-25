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

export type PlayMethod = "Transcode" | "DirectStream" | "DirectPlay";

export type RepeatMode = "RepeatNone" | "RepeatAll" | "RepeatOne";

export type PlaybackOrder = "Default" | "Shuffle";

export interface QueueItem {
  Id?: string;
  PlaylistItemId?: string | null;
}
