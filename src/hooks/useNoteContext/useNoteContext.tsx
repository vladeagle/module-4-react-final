import { use } from "react";
import { NoteContext } from "../../contexts/NoteContext";

export const useNoteContext = () => use(NoteContext);
