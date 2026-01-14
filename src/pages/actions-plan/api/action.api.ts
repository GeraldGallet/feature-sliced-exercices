import { useCallback, useContext, useState } from "react";
import {
  type ActionModel,
  type ActionStatus,
  type CreateActionInput,
  ActionContext,
  canMarkActionAs,
  isActionValidToCreate,
} from "../../../shared/actions-plan";

export const useActionListProviders = () => {
  const { repository } = useContext(ActionContext);
  const [actions, setActions] = useState<ActionModel[] | null>(null);

  const loadActions = useCallback(async () => {
    const loadedActions = await repository.get();

    console.log("loaded action", loadedActions);
    setActions(loadedActions);
  }, [repository, setActions]);

  const createAction = async (input: CreateActionInput) => {
    console.log("Creating actions");
    console.log({ ...input, status: "todo" });

    if (!isActionValidToCreate(input)) {
      return;
    }

    await repository.create(input);
    await loadActions();
  };

  const deleteAction = async (id: string) => {
    await repository.delete(id);
    await loadActions();
  };

  const markActionAs = async (actionId: string, status: ActionStatus) => {
    const action = actions?.find((action) => action.id === actionId);

    if (!action) {
      return;
    }

    if (!canMarkActionAs(action, status)) {
      return;
    }

    await repository.markAs(actionId, status);
    await loadActions();
  };

  return {
    actions,
    loadActions,
    createAction,
    deleteAction,
    markActionAs,
  };
};
