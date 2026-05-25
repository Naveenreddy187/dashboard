import { useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import NoteForm from "../components/notes/NoteForm";

import NotesList from "../components/notes/NotesList";

import { useNotes } from "../context/NoteContext";

const Notes = () => {
  const { notes } = useNotes();

  const [search, setSearch] =
    useState("");

  const filteredNotes = notes.filter(
    (note) =>
      note.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  const sortedNotes = [
    ...filteredNotes,
  ].sort(
    (a, b) =>
      b.pinned - a.pinned
  );

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">
            Notes
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your sticky notes
          </p>
        </div>

        <NoteForm />

        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full border p-3 rounded-lg"
        />

        <NotesList
          notes={sortedNotes}
        />
      </div>
    </DashboardLayout>
  );
};

export default Notes;