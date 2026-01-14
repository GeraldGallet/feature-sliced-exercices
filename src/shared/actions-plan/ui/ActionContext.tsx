import { createContext } from "react";
import { ActionInMemoryRepository } from "../api/action.in-memory.repository";
import type { ActionContextModel } from "../model/action.context";

export const ActionContext = createContext<ActionContextModel>({
  repository: new ActionInMemoryRepository(),
});
