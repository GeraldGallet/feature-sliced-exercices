import type {
  ActionModel,
  ActionStatus,
  CreateActionInput,
} from "../model/action.model";
import type { ActionRepository } from "../model/action.repository";

export class ActionInMemoryRepository implements ActionRepository {
  public static key = "actions-plan-actions";

  public async get(): Promise<ActionModel[]> {
    const storedValue = localStorage.getItem(ActionInMemoryRepository.key);

    if (!storedValue) {
      return [];
    }

    return JSON.parse(storedValue) as ActionModel[];
  }

  public async create(input: CreateActionInput): Promise<void> {
    const storedValue = await this.get();

    localStorage.setItem(
      ActionInMemoryRepository.key,
      JSON.stringify([...storedValue, { ...input, status: "todo" }]),
    );
  }

  public async markAs(id: string, status: ActionStatus): Promise<void> {
    const storedValue = await this.get();

    const updatedValue = storedValue.map((action) =>
      action.id === id ? { ...action, status } : action,
    );

    localStorage.setItem(
      ActionInMemoryRepository.key,
      JSON.stringify(updatedValue),
    );
  }

  public async delete(id: string): Promise<void> {
    const storedValue = await this.get();

    localStorage.setItem(
      ActionInMemoryRepository.key,
      JSON.stringify(storedValue.filter((action) => action.id !== id)),
    );
  }
}
