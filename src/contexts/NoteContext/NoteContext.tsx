import { createContext } from "react";
import type { INoteContextType } from "../../interfaces/note-context-type.interface";

export const NoteContext = createContext<INoteContextType>({
  note: null,
  setActiveNote: () => {},
});
