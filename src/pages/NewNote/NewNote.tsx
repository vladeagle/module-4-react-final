import { SimpleMdeReact } from "react-simplemde-editor";
import "easymde/dist/easymde.min.css";
import { useMemo } from "react";
import { db } from "../../database/db";
import { Link, useNavigate } from "react-router";
import { Button } from "@mantine/core";

export function NewNote() {
  const navigate = useNavigate();

  const onNoteAdd = async () => {
    const autosavedValue = localStorage.getItem("smde_autosave") || "";
    if (autosavedValue) {
      try {
        await db.notes.add({
          name: `${autosavedValue.substring(0, 24)}${
            autosavedValue.length > 24 ? "..." : ""
          }`,
          text: autosavedValue,
        });
        localStorage.setItem("smde_autosave", "");
        navigate("/");
      } catch (error) {
        console.log(error);
      }
    } else {
      navigate("/");
    }
  };

  const autosavedValue = localStorage.getItem("smde_autosave") || "";
  const anOptions = useMemo(() => {
    return {
      autosave: {
        enabled: true,
        uniqueId: "autosave",
        delay: 300,
      },
    };
  }, []);

  return (
    <>
      <div className="new-note">
        <div className="note-menu">
          <Link className="link-btn" to="/" onClick={onNoteAdd}>
            &lt;
          </Link>
          <Button onClick={onNoteAdd} color="yellow" radius="md" size="md">
            Добавить заметку
          </Button>
        </div>
        <h2>Заметка</h2>
        <SimpleMdeReact value={autosavedValue} options={anOptions} />
      </div>
    </>
  );
}
