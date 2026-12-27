import type { MediaType } from "./ItemsModels";

export interface CreatePlaylistDto {
  Name: string;
  Ids?: string[];
  UserId?: string | null;
  MediaType?: MediaType | null;
  Users?: PlaylistUserPermissions[];
  IsPublic?: boolean;
}

export interface PlaylistCreationResult {
  Id?: string;
}

export interface PlaylistDto {
  OpenAccess?: boolean;
  Shares: PlaylistUserPermissions[];
  ItemIds: string[];
}

export interface PlaylistUserPermissions {
  UserId?: string;
  CanEdit?: boolean;
}

export interface UpdatePlaylistDto {
  Name?: string | null;
  Ids?: string[] | null;
  Users?: PlaylistUserPermissions[] | null;
  IsPublic?: boolean | null;
}

export interface UpdatePlaylistUserDto {
  CanEdit?: boolean | null;
}
