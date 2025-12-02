import Notes from "../../DB/tempDb";
import { v4 as uuid } from "uuid";
export const addNote = async (title, content) => {
  try {
    const obj = { id: uuid(), title, content };
    await new Promise((resolve) => {
      setTimeout(() => {
        Notes.push(obj);
        resolve()
      }, 500);
    });
    return obj;
  } catch (error) {
    throw error;
  }
};
