import type { DayOfWeek } from "./ItemsModels";

export type TaskCompletionStatus =
  "Completed" | "Failed" | "Cancelled" | "Aborted";

export interface TaskInfo {
  Name?: string;
  State: TaskState;
  CurrentProgressPercentage?: number;
  Id?: string;
  LastExecutionResult?: TaskResult;
  Triggers?: TaskTriggerInfo[];
  Description?: string;
  Category?: string;
  IsHidden: boolean;
  Key?: string;
}

export interface TaskResult {
  StartTimeUtc: string;
  EndTimeUtc: string;
  Status: TaskCompletionStatus;
  Name?: string;
  Key?: string;
  Id?: string;
  ErrorMessage?: string;
  LongErrorMessage?: string;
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
