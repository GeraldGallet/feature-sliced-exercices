import {
  actionStatuses,
  canMarkActionAs,
  type ActionModel,
  type ActionStatus,
} from "../../../shared/actions-plan";

interface ActionListProps {
  actions: ActionModel[];

  deleteAction(actionId: string): void;
  markActionAs(actionId: string, status: ActionStatus): void;
}

export function ActionList({
  actions,
  deleteAction,
  markActionAs,
}: ActionListProps) {
  return (
    <ul>
      {actions?.map((action) => (
        <li>
          {action.title} - {action.status} -{" "}
          {actionStatuses.map(
            (status) =>
              canMarkActionAs(action, status) && (
                <button onClick={() => markActionAs(action.id, status)}>
                  Mark as {status}
                </button>
              ),
          )}
          <button onClick={() => deleteAction(action.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
