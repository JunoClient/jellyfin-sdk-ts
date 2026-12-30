import type { EnumValue } from "./Shared";

export interface BufferRequestDto {
  When?: string;
  PositionTicks?: number;
  IsPlaying?: boolean;
  PlaylistItemId?: string;
}

export interface GroupInfoDto {
  GroupId: string;
  GroupName: string;
  State: GroupStateType;
  Participants: string[];
  LastUpdatedAt: string;
}

export const GroupQueueMode = {
  Queue: "Queue",
  QueueNext: "QueueNext",
} as const;

export type GroupQueueMode = EnumValue<typeof GroupQueueMode>;

export const GroupRepeatMode = {
  RepeatOne: "RepeatOne",
  RepeatAll: "RepeatAll",
  RepeatNone: "RepeatNone",
} as const;

export type GroupRepeatMode = EnumValue<typeof GroupRepeatMode>;

export const GroupShuffleMode = {
  Sorted: "Sorted",
  Shuffle: "Shuffle",
} as const;

export type GroupShuffleMode = EnumValue<typeof GroupShuffleMode>;

export const GroupStateType = {
  Idle: "Idle",
  Waiting: "Waiting",
  Paused: "Paused",
  Playing: "Playing",
} as const;

export type GroupStateType = EnumValue<typeof GroupStateType>;

export interface IgnoreWaitRequestDto {
  IgnoreWait?: boolean;
}

export interface JoinGroupRequestDto {
  GroupId?: string;
}

export interface MovePlaylistItemRequestDto {
  PlaylistItemId?: string;
  NewIndex?: number;
}

export interface NewGroupRequestDto {
  GroupName?: string;
}

export interface NextItemRequestDto {
  PlaylistItemId?: string;
}

export interface PingRequestDto {
  Ping?: number;
}

export interface PlayRequestDto {
  PlayingQueue?: string[];
  PlayingItemPosition?: number;
  StartPositionTicks?: number;
}

export interface PreviousItemRequestDto {
  PlaylistItemId?: string;
}

export interface QueueRequestDto {
  ItemIds?: string[];
  Mode?: GroupQueueMode;
}

export interface ReadyRequestDto {
  When?: string;
  PositionTicks?: number;
  IsPlaying?: boolean;
  PlaylistItemId?: string;
}

export interface RemoveFromPlaylistRequestDto {
  PlaylistItemIds?: string[];
  ClearPlaylist?: boolean;
  ClearPlayingItem?: boolean;
}

export interface SeekRequestDto {
  PositionTicks?: number;
}

export interface SetPlaylistItemRequestDto {
  PlaylistItemId?: string;
}

export interface SetRepeatModeRequestDto {
  Mode?: GroupRepeatMode;
}

export interface SetShuffleModeRequestDto {
  Mode?: GroupShuffleMode;
}
