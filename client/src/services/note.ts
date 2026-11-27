import type { Note } from "../types/note";

const API_URL =
  import.meta.env.VITE_MODE === "development"
    ? import.meta.env.VITE_LOCAL_API_URL
    : import.meta.env.VITE_API_URL;

export const getNotes = async (): Promise<Note[]> => {
  try {
    const response = await fetch(`${API_URL}/todos`);

    if (!response.ok) {
      throw new Error(
        `Failed to fetch notes: ${response.status} ${response.statusText}`,
      );
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return []; // Fallback empty array is safe here for lists
  }
};

export const createNote = async (title: string): Promise<Note> => {
  const response = await fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to create note: ${response.status} ${response.statusText}`,
    );
  }

  const { data } = await response.json();
  return data;
};

export const updateNote = async (id: string, title: string): Promise<Note> => {
  const response = await fetch(`${API_URL}/todos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to update note: ${response.status} ${response.statusText}`,
    );
  }
  const { data } = await response.json();
  return data;
};

export const deleteNote = async (id: string) => {
  const response = await fetch(`${API_URL}/todos/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to delete note: ${response.status} ${response.statusText}`,
    );
  }
  const { data } = await response.json();
  return data;
};