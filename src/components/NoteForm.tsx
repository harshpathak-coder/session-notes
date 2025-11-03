import React, { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import type { SessionNote } from "../types";
import { supabase } from "../lib/supabaseClient";

interface Props {
  onAdd: (note: SessionNote) => Promise<void>;
}

export default function NoteForm({ onAdd }: Props) {
  const [form, setForm] = useState<SessionNote>({
    client_name: "",
    session_date: "",
    notes: "",
    duration: 30,
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value, type } = e.target;
  setForm({
    ...form,
    [name]: type === "number" ? Number(value) : value,
  });
};


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Call edge function for validation
    const { data, error } = await supabase.functions.invoke(
      "validate-session-note",
      {
        body: form,
      }
    );

    if (error || !data) {
      setError(error?.message || "Validation service unavailable");
      setLoading(false);
      return;
    }

    if (!data.valid) {
      setError(data.error || "Validation failed");
      setLoading(false);
      return;
    }

    try {
      await onAdd(form);
      setForm({ client_name: "", session_date: "", notes: "", duration: 30 });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 400 }}
    >
      <TextField
        name="client_name"
        label="Client Name"
        value={form.client_name}
        onChange={handleChange}
        required
      />
      <TextField
        type="date"
        name="session_date"
        label="Session Date"
        value={form.session_date}
        onChange={handleChange}
        InputLabelProps={{ shrink: true }}
        required
      />
      <TextField
        name="notes"
        label="Quick Notes"
        value={form.notes}
        onChange={handleChange}
        multiline
        inputProps={{ maxLength: 500 }}
      />
      <TextField
        type="number"
        name="duration"
        label="Duration (minutes)"
        value={form.duration}
        onChange={handleChange}
        inputProps={{ min: 15, max: 120 }}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <Button type="submit" variant="contained" disabled={loading}>
        {loading ? "Saving..." : "Add Note"}
      </Button>
    </Box>
  );
}
