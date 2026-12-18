import { Stack } from './structures/stack.ts';

export type HistoryAction = {
  description: string;
  undo: () => void | Promise<void>;
  redo: () => void | Promise<void>;
};

const undoStack = new Stack<HistoryAction>();
const redoStack = new Stack<HistoryAction>();

export const actionHistory = {
  record(action: HistoryAction): void {
    undoStack.push(action);
    redoStack.clear();
  },

  async undo(): Promise<string | undefined> {
    const action = undoStack.pop();
    if (!action) return undefined;
    await action.undo();
    redoStack.push(action);
    return action.description;
  },

  async redo(): Promise<string | undefined> {
    const action = redoStack.pop();
    if (!action) return undefined;
    await action.redo();
    undoStack.push(action);
    return action.description;
  },

  get canUndo(): boolean {
    return !undoStack.isEmpty();
  },

  get canRedo(): boolean {
    return !redoStack.isEmpty();
  },
};