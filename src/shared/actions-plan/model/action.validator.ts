import type {
  ActionModel,
  ActionStatus,
  CreateActionInput,
} from "./action.model";

export const isActionValidToCreate = (input: Partial<CreateActionInput>) => {
  console.log("validating action", input);

  if (input.title === null || input.title === undefined) {
    return false;
  }

  if (input.title.length < 3) {
    return false;
  }

  return true;
};

export const canMarkActionAs = (
  action: ActionModel,
  wantedStatus: ActionStatus,
) => {
  const availableNextStatusFromCurrentStatus: Record<
    ActionStatus,
    ActionStatus[]
  > = {
    todo: ["in_progress"],
    in_progress: ["done"],
    done: [],
  };

  return availableNextStatusFromCurrentStatus[action.status].includes(
    wantedStatus,
  );
};
