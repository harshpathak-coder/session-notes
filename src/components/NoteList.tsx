import { useState } from "react";
import { Card, CardContent, Typography, Button, Stack } from "@mui/material";
//import Grid from "@mui/material/Grid2";
import type { SessionNote } from "../types";
import DeleteDialog from "./DeleteDialog";

interface Props {
  notes: SessionNote[];
  onDelete: (id: string) => Promise<void>;
}

export default function NoteList({ notes, onDelete }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <Stack spacing={2} sx={{ marginTop: 2 }}>
      {notes.map((note) => (
        <Card key={note.id}>
          <CardContent>
            <Typography variant="h6">{note.client_name}</Typography>
            <Typography color="text.secondary">
              {note.session_date} • {note.duration} min
            </Typography>
            <Typography variant="body2" sx={{ marginTop: 1 }}>
              {note.notes.length > 100
                ? note.notes.substring(0, 100) + "..."
                : note.notes}
            </Typography>
            <Button
              variant="outlined"
              color="error"
              sx={{ marginTop: 2 }}
              onClick={() => setOpenId(note.id!)}
            >
              Delete
            </Button>
          </CardContent>
          <DeleteDialog
            open={openId === note.id}
            onClose={() => setOpenId(null)}
            onConfirm={() => {
              onDelete(note.id!);
              setOpenId(null);
            }}
          />
        </Card>
      ))}
    </Stack>
  );
}
