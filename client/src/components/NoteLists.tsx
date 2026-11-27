import { useEffect, useState } from "react";
import { getNotes, createNote, deleteNote, updateNote } from "../services/note";
import type { Note } from "../types/note";

const NoteLists = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [editMode, setEditMode] = useState<boolean>(false);
  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotes = async () => {
      const data = await getNotes();
      setNotes(data);
    };
    fetchNotes();
  }, []);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      if (editMode && editId) {
        const updatedNote = await updateNote(editId, title);
        setNotes((prevNotes) =>
          prevNotes.map((note) => (note._id === editId ? updatedNote : note)),
        );
        setEditId(null);
        setEditMode(false);
        setTitle("");
      } else {
        const newNote = await createNote(title);
        setNotes((prevNotes) => [...prevNotes, newNote]);
        setTitle(""); // Clear input after successful creation
      }
    } catch (error) {
      console.error("Failed to create note:", error);
    }
  };

  const handleUpdate = async (note: Note) => {
    setEditMode(true);
    setTitle(note.title);
    setEditId(note._id);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteNote(id);
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <h2>Note Lists</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter new note title..."
        />
        <button type="submit"> {editMode ? "Update Note" : "Add Note"} </button>
      </form>
      {notes.length === 0 ? (
        <p>No notes found.</p>
      ) : (
        <ul>
          {notes.map((note) => (
              <li key={note._id}>
                {note.title}
                <button onClick={() => handleUpdate(note)}> Edit </button>
                <button onClick={() => handleDelete(note._id)}> Delete </button>
              </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default NoteLists;
