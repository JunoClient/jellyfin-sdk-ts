import type { EnumValue } from "./Shared";

import type { DayOfWeek } from "./ItemsModels";

export const TaskCompletionStatus = {
  Completed: "Completed",
  Failed: "Failed",
  Cancelled: "Cancelled",
  Aborted: "Aborted",
} as const;

export type TaskCompletionStatus = EnumValue<typeof TaskCompletionStatus>;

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

export const TaskState = {
  Idle: "Idle",
  Cancelling: "Cancelling",
  Running: "Running",
} as const;

export type TaskState = EnumValue<typeof TaskState>;

export interface TaskTriggerInfo {
  Type?: TaskTriggerInfoType;
  TimeOfDayTicks?: number | null;
  IntervalTicks?: number | null;
  DayOfWeek?: DayOfWeek | null;
  MaxRuntimeTicks?: number | null;
}

export const TaskTriggerInfoType = {
  DailyTrigger: "DailyTrigger",
  WeeklyTrigger: "WeeklyTrigger",
  IntervalTrigger: "IntervalTrigger",
  StartupTrigger: "StartupTrigger",
} as const;

export type TaskTriggerInfoType = EnumValue<typeof TaskTriggerInfoType>;
