import type { INote } from "./note.interface";
export interface INoteContextType {
    note: INote | null;
    setActiveNote: (note: INote) => void;
}
