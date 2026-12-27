export interface BufferRequestDto {
  When?: string;
  PositionTicks?: number;
  IsPlaying?: boolean;
  PlaylistItemId?: string;
}

export interface GroupInfoDto {
  GroupId?: string;
  GroupName?: string;
  State?: GroupStateType;
  Participants?: string[];
  LastUpdatedAt?: string;
}

export type GroupQueueMode = "Queue" | "QueueNext";
export type GroupRepeatMode = "RepeatOne" | "RepeatAll" | "RepeatNone";
export type GroupShuffleMode = "Sorted" | "Shuffle";
export type GroupStateType = "Idle" | "Waiting" | "Paused" | "Playing";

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
