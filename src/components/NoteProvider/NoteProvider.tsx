import { useState, type FC, type ReactNode } from "react";
import type { INote } from "../../interfaces/note.interface";
import { NoteContext } from "../../contexts/NoteContext";

export const NoteProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [note, setNote] = useState<INote | null>(null);

  const setActiveNote = (note: INote) => {
    setNote(note);
  };

  return <NoteContext value={{ note, setActiveNote }}>{children}</NoteContext>;
};
