export const actionStatuses = ["todo", "in_progress", "done"];
export type ActionStatus = (typeof actionStatuses)[number];

export interface ActionModel {
  id: string;
  title: string;
  status: ActionStatus;
}

export interface CreateActionInput {
  title: string;
}
