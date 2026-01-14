import type {
  ActionModel,
  ActionStatus,
  CreateActionInput,
} from "./action.model";

export abstract class ActionRepository {
  public abstract get(): Promise<ActionModel[]>;
  public abstract create(input: CreateActionInput): Promise<void>;
  public abstract markAs(id: string, status: ActionStatus): Promise<void>;
  public abstract delete(id: string): Promise<void>;
}
