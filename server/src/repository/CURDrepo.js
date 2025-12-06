import Notes from "../DB/tempDb.js";
import { v4 as uuid } from "uuid";
export const addNote = async (title) => {
  try {
    const obj = { id: uuid(), title, content: [] };
    await new Promise((resolve) => {
      setTimeout(() => {
        Notes.push(obj);
        resolve();
      }, 1000);
    });
    // console.log(Notes)
    return obj;
  } catch (error) {
    throw error;
  }
};

export const findById = async (id) => {
  try {
    const note = await new Promise((resolve) => {
      setTimeout(() => {
        resolve(Notes.find((n) => n.id === id));
      }, 1000);
    });

    if (!note) {
      throw {
        message: "note not found",
      };
    }
    console.log(note);

    return note;
  } catch (error) {
    throw error;
  }
};

export const addItem = async (item, id) => {
  try {
    const note = Notes.find((n) => n.id == id);
    if (!note) {
      throw {
        message: "note not found",
      };
    }
    await new Promise((resolve) => {
      setTimeout(() => {
        note.content.push(item);
        resolve();
      }, 2000);
    });
    return note;
  } catch (error) {
    throw error;
  }
};

export const deleteNote = async (id) => {
  try {
    const noteIndex =  Notes.findIndex(n => n.id == id)
    if (noteIndex === -1) {
      throw {
        message: "note not found",
      };
    }
    const deletedNote = await new Promise((resolve) => {
      setTimeout(() => {
      resolve(Notes.splice(noteIndex,1)[0])
      }, 2000);
    });
    return deletedNote;
  } catch (error) {
    throw error;
  }
};
