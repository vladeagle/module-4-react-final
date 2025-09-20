import { db } from "../../database/db";
import { Link, useNavigate, useParams } from "react-router-dom";
import MarkdownPreview from "@uiw/react-markdown-preview";
import type { INote } from "../../interfaces/note.interface";
import { Modal, Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useLiveQuery } from "dexie-react-hooks";
import { useNoteContext } from "../../hooks/useNoteContext";

export function NotePreview() {
  const { note } = useNoteContext();
  const [opened, { open, close }] = useDisclosure(false);
  const { id } = useParams();
  const dbNoteById = useLiveQuery(() => db.notes.get(Number(id)));
  const navigate = useNavigate();

  let activeNote = null;
  if (note) {
    activeNote = note;
  } else {
    activeNote = dbNoteById;
  }

  async function onNoteDelete(el: INote) {
    try {
      await db.notes.delete(el.id);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="note-preview">
      {activeNote?.id ? (
        <>
          <Modal
            opened={opened}
            onClose={close}
            title="Внимание"
            overlayProps={{
              backgroundOpacity: 0.55,
              blur: 3,
            }}
          >
            Вы уверены, что хотите удалить заметку?
            <div className="modal-btns">
              <Button
                onClick={() => onNoteDelete(activeNote)}
                color="yellow"
                radius="md"
                size="md"
              >
                Да
              </Button>
              <Button onClick={close} color="yellow" radius="md" size="md">
                Отмена
              </Button>
            </div>
          </Modal>
          <div className="note-menu">
            <Link className="link-btn" to="/">
              &lt;
            </Link>
            <Link className="link-btn" to={`/notes/${activeNote.id}?edit=true`}>
              Редактировать заметку
            </Link>
            <Button onClick={open} color="yellow" radius="md" size="md">
              Удалить заметку
            </Button>
          </div>
          <h2>Просмотр Заметки</h2>
          <MarkdownPreview source={activeNote.text} />
        </>
      ) : (
        <h4>Выберите заметку для просмотра</h4>
      )}
    </div>
  );
}
