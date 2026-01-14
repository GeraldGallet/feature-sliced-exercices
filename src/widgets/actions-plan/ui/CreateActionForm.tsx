import { useState } from "react";
import {
  type CreateActionInput,
  isActionValidToCreate,
} from "../../../shared/actions-plan";

interface CreateActionFormProps {
  onCreateAction(input: CreateActionInput): void;
}

export function CreateActionForm({ onCreateAction }: CreateActionFormProps) {
  const [newAction, setNewAction] = useState<CreateActionInput>({ title: "" });

  const createAction = () => {
    onCreateAction(newAction);
    setNewAction({ title: "" });
  };

  return (
    <>
      <input
        type="text"
        value={newAction.title}
        onChange={(e) =>
          setNewAction((prev) => ({ ...prev, title: e.target.value }))
        }
      />
      <button
        onClick={createAction}
        disabled={!isActionValidToCreate(newAction)}
      >
        Add
      </button>
    </>
  );
}
