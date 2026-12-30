import type { EnumValue } from "./Shared";

export interface DefaultDirectoryBrowserInfoDto {
  Path?: string;
}

export interface FileSystemEntryInfo {
  Name?: string;
  Path?: string;
  Type: FileSystemEntryType;
}

export interface ValidatePathDto {
  ValidateWritable?: boolean;
  Path?: string | null;
  IsFile?: boolean | null;
}

export const FileSystemEntryType = {
  File: "File",
  Directory: "Directory",
  NetworkComputer: "NetworkComputer",
  NetworkShare: "NetworkShare",
} as const;

export type FileSystemEntryType = EnumValue<typeof FileSystemEntryType>;
