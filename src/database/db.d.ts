import Dexie, { type EntityTable } from 'dexie';
import type { INote } from '../interfaces/note.interface';
declare const db: Dexie & {
    notes: EntityTable<INote, "id">;
};
export { db };
