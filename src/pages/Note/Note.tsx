import "easymde/dist/easymde.min.css";
import { useSearchParams } from "react-router-dom";
import { NotePreview } from "../../components/NotePreview";
import { NoteEdit } from "../../components/NoteEdit";

export function Note() {
  const [searchParams] = useSearchParams();
  const isPreview = searchParams.get("preview");

  return <>{isPreview ? <NotePreview /> : <NoteEdit />}</>;
}
