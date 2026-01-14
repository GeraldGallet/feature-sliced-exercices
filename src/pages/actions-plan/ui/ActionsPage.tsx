import { useEffect } from "react";
import { type CreateActionInput } from "../../../shared/actions-plan";
import { ActionList, CreateActionForm } from "../../../widgets/actions-plan";
import { useActionListProviders } from "../api/action.api";

export function ActionsPage() {
  const { createAction, actions, loadActions, deleteAction, markActionAs } =
    useActionListProviders();

  const onAddAction = (input: CreateActionInput) => {
    createAction(input);
    loadActions();
  };

  useEffect(() => {
    loadActions();
  }, [loadActions]);

  return (
    <>
      <CreateActionForm onCreateAction={onAddAction} />
      {actions && (
        <ActionList
          actions={actions}
          deleteAction={deleteAction}
          markActionAs={markActionAs}
        />
      )}
    </>
  );
}
