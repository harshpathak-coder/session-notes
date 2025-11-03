import { Container, Typography, Divider } from "@mui/material";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import { useSessionNotes } from "./hooks/useSessionNotes";

export default function App() {
  const { notes, loading, error, addNote, deleteNote } = useSessionNotes();

  return (
    <Container sx={{ paddingY: 4 }}>
      <Typography variant="h4" gutterBottom>
        Therapy Session Notes
      </Typography>
      <NoteForm onAdd={addNote} />
      <Divider sx={{ marginY: 3 }} />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <NoteList notes={notes} onDelete={deleteNote} />
    </Container>
  );
}
