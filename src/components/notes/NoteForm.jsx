import { useState } from "react";

import { useNotes } from "../../context/NoteContext";

const NoteForm = () => {
  const { addNote } = useNotes();

  const [title, setTitle] =
    useState("");

  const [content, setContent] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content) {
      alert("Fill all fields");
      return;
    }

    const newNote = {
      id: Date.now(),
      title,
      content,
      pinned: false,
       completed: false,
      createdAt:
        new Date().toLocaleDateString(),
    };

    addNote(newNote);

    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-yellow-100 p-6 rounded-2xl shadow-lg space-y-4"
    >
      <h2 className="text-2xl font-bold">
        Create Note
      </h2>

      <input
        type="text"
        placeholder="Note Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        className="w-full p-3 rounded-lg border"
      />

      <textarea
        placeholder="Write note..."
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        className="w-full p-3 rounded-lg border h-32"
      />

      <button className="bg-yellow-500 text-white px-6 py-3 rounded-lg">
        Add Note
      </button>
    </form>
  );
};

export default NoteForm;