import SimpleMdeReact from "react-simplemde-editor";
import { useMemo } from "react";
import { db } from "../../database/db";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { INote } from "../../interfaces/note.interface";
import { useLiveQuery } from "dexie-react-hooks";
import { Button } from "@mantine/core";

export function NoteEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dbNoteById = useLiveQuery(() => db.notes.get(Number(id)));
  const autosavedValue = localStorage.getItem("smde_autosave") || dbNoteById?.text;
  const anOptions = useMemo(() => {
    return {
      autosave: {
        enabled: true,
        uniqueId: "autosave",
        delay: 300,
      },
    };
  }, []);

  const onNoteEdit = async (el: INote) => {
    const autosavedValue = localStorage.getItem("smde_autosave") || "";
    const val = autosavedValue ? autosavedValue : "Пустая заметка";
    try {
      await db.notes.update(el.id, {
        name: `${val.substring(0, 24)}${val.length > 24 ? "..." : ""}`,
        text: autosavedValue ? autosavedValue : "",
      });
      localStorage.setItem("smde_autosave", "");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {dbNoteById?.id && (
        <div className="note-edit">
          <div className="note-menu">
            <Link
              className="link-btn"
              to="/"
              onClick={() => onNoteEdit(dbNoteById)}
            >
              &lt;
            </Link>
            <Button
              onClick={() => onNoteEdit(dbNoteById)}
              color="yellow"
              radius="md"
              size="md"
            >
              Сохранить заметку
            </Button>
          </div>
          <h2>Редактирование Заметки</h2>
          <SimpleMdeReact value={autosavedValue} options={anOptions} />
        </div>
      )}
    </>
  );
}
