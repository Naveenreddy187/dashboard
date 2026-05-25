import {
  createContext,
  useContext,
  useState,
} from "react";

const NoteContext = createContext();

export const NoteProvider = ({
  children,
}) => {
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) ||
      []
  );

  const saveNotes = (updatedNotes) => {
    setNotes(updatedNotes);

    localStorage.setItem(
      "notes",
      JSON.stringify(updatedNotes)
    );
  };

  const addNote = (note) => {
    saveNotes([...notes, note]);
  };

  const deleteNote = (id) => {
    const updatedNotes = notes.filter(
      (note) => note.id !== id
    );

    saveNotes(updatedNotes);
  };

  const editNote = (updatedNote) => {
    const updatedNotes = notes.map(
      (note) =>
        note.id === updatedNote.id
          ? updatedNote
          : note
    );

    saveNotes(updatedNotes);
  };

  const pinNote = (id) => {
    const updatedNotes = notes.map(
      (note) =>
        note.id === id
          ? {
              ...note,
              pinned: !note.pinned,
            }
          : note
    );

    saveNotes(updatedNotes);
  };

  const toggleComplete = (id) => {
    const updatedNotes = notes.map(
      (note) =>
        note.id === id
          ? {
              ...note,
              completed:
                !note.completed,
            }
          : note
    );

    saveNotes(updatedNotes);
  };

  return (
    <NoteContext.Provider
      value={{
        notes,
        addNote,
        deleteNote,
        editNote,
        pinNote,
        toggleComplete,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
};

export const useNotes = () =>
  useContext(NoteContext);