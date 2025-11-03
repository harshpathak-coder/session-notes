import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import type { SessionNote } from "../types";

export function useSessionNotes() {
  const [notes, setNotes] = useState<SessionNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNotes = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("session_notes")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setNotes(data || []);
    setLoading(false);
  };

 const addNote = async (note: SessionNote): Promise<void> => {
  const { error } = await supabase.from("session_notes").insert([note]);
  if (error) throw error;
  await fetchNotes();
};

  const deleteNote = async (id: string) => {
    const { error } = await supabase
      .from("session_notes")
      .delete()
      .eq("id", id);
    if (error) throw error;
    await fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return { notes, loading, error, addNote, deleteNote };
}
