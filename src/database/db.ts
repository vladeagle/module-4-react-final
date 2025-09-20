import Dexie, { type EntityTable } from 'dexie';
import type { INote } from '../interfaces/note.interface';

const db = new Dexie('NotesDatabase') as Dexie & {
  notes: EntityTable<
    INote,
    'id'
  >;
};

db.version(1).stores({
  notes: '++id, name, text'
});

export { db };
