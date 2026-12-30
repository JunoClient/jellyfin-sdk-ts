import type { EnumValue } from "./Shared";

import type { SortOrder } from "./ItemsModels";

export interface DisplayPreferencesDto {
  Id?: string | null;
  ViewType?: string | null;
  SortBy?: string | null;
  IndexBy?: string | null;
  RememberIndexing?: boolean;
  PrimaryImageHeight?: number;
  PrimaryImageWidth?: number;
  CustomPrefs?: Record<string, string | null>;
  ScrollDirection?: ScrollDirection;
  ShowBackdrop?: boolean;
  RememberSorting?: boolean;
  SortOrder?: SortOrder;
  ShowSidebar?: boolean;
  Client?: string | null;
}

export const ScrollDirection = {
  Horizontal: "Horizontal",
  Vertical: "Vertical",
} as const;

export type ScrollDirection = EnumValue<typeof ScrollDirection>;
