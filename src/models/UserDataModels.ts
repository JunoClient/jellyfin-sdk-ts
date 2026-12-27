export interface UpdateUserItemDataDto {
  Rating?: number | null;
  PlayedPercentage?: number | null;
  UnplayedItemCount?: number | null;
  PlaybackPositionTicks?: number | null;
  PlayCount?: number | null;
  IsFavorite?: boolean | null;
  Likes?: boolean | null;
  LastPlayedDate?: string | null;
  Played?: boolean | null;
  Key?: string | null;
  ItemId?: string | null;
}
