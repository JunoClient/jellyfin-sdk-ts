import type { DayOfWeek } from "./ItemsModels";

export type TaskCompletionStatus =
  "Completed" | "Failed" | "Cancelled" | "Aborted";

export interface TaskInfo {
  Name?: string | null;
  State?: TaskState;
  CurrentProgressPercentage?: number | null;
  Id?: string | null;
  LastExecutionResult?: TaskResult | null;
  Triggers?: TaskTriggerInfo[] | null;
  Description?: string | null;
  Category?: string | null;
  IsHidden?: boolean;
  Key?: string | null;
}

export interface TaskResult {
  StartTimeUtc?: string;
  EndTimeUtc?: string;
  Status?: TaskCompletionStatus;
  Name?: string | null;
  Key?: string | null;
  Id?: string | null;
  ErrorMessage?: string | null;
  LongErrorMessage?: string | null;
}

export type TaskState = "Idle" | "Cancelling" | "Running";

export interface TaskTriggerInfo {
  Type?: TaskTriggerInfoType;
  TimeOfDayTicks?: number | null;
  IntervalTicks?: number | null;
  DayOfWeek?: DayOfWeek | null;
  MaxRuntimeTicks?: number | null;
}

export type TaskTriggerInfoType =
  "DailyTrigger" | "WeeklyTrigger" | "IntervalTrigger" | "StartupTrigger";
