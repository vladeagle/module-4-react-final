import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../../database/db";
import { Link } from "react-router-dom";
import { useNoteContext } from "../../hooks/useNoteContext";

export function NotesList() {
  const dbNotes = useLiveQuery(() => db.notes.toArray());
  const { setActiveNote } = useNoteContext();

  // Будущий поиск:
  // async function findNotes(search: string) {
  //   try {
  //     const res = await db.notes
  //       .where("text")
  //       .anyOfIgnoreCase(search)
  //       .toArray();
  //     return res;
  //   } catch (error) {
  //     console.error(error);
  //   }
  // }

  return (
    <>
      {dbNotes && dbNotes?.length > 0 && (
        <ul className="notes-list">
          {dbNotes?.map((note) => (
            <Link
              key={note.id}
              to={`/notes/${note.id}?preview=true`}
              onClick={() => setActiveNote(note)}
            >
              {note.name}
            </Link>
          ))}
        </ul>
      )}
    </>
  );
}
