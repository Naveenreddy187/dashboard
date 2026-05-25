import {
  Trash2,
  Pencil,
  Pin,
  Save,
  CheckCircle,
} from "lucide-react";

import { useState } from "react";

import { useNotes } from "../../context/NoteContext";

const NoteCard = ({ note }) => {
  const {
    deleteNote,
    editNote,
    pinNote,
    toggleComplete,
  } = useNotes();

  const [editing, setEditing] =
    useState(false);

  const [formData, setFormData] =
    useState({
      title: note.title,
      content: note.content,
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSave = () => {
    editNote({
      ...note,
      ...formData,
    });

    setEditing(false);
  };

  return (
    <div
      className={`rounded-2xl shadow-lg p-5 ${
        note.completed
          ? "bg-green-100"
          : note.pinned
          ? "bg-yellow-300"
          : "bg-yellow-100"
      }`}
    >
      {editing ? (
        <div className="space-y-4">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border"
          />

          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border h-28"
          />

          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg flex items-center gap-2"
          >
            <Save size={18} />
            Save
          </button>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-start">
            <div>
              <h2
                className={`text-2xl font-bold ${
                  note.completed
                    ? "line-through"
                    : ""
                }`}
              >
                {note.title}
              </h2>

              <p className="mt-3 text-gray-700">
                {note.content}
              </p>
            </div>

            <button
              onClick={() =>
                pinNote(note.id)
              }
            >
              <Pin
                size={20}
                className={
                  note.pinned
                    ? "fill-black"
                    : ""
                }
              />
            </button>
          </div>

          <p className="text-sm mt-4 text-gray-600">
            {note.createdAt}
          </p>

          <div className="flex gap-3 mt-5">
            <button
              onClick={() =>
                toggleComplete(
                  note.id
                )
              }
              className="bg-green-500 text-white p-2 rounded-lg"
            >
              <CheckCircle size={18} />
            </button>

            <button
              onClick={() =>
                setEditing(true)
              }
              className="bg-yellow-500 text-white p-2 rounded-lg"
            >
              <Pencil size={18} />
            </button>

            <button
              onClick={() =>
                deleteNote(note.id)
              }
              className="bg-red-500 text-white p-2 rounded-lg"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default NoteCard;