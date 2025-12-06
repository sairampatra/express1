import { addItem, addNote, deleteNote, findById } from "../repository/CURDrepo.js";

export const createService = async (title) => {
  try {
    if (!title) {
      throw {
        status: 404,
        message: "title require",
      };
    }

    const note = await addNote(title);
    return note;
  } catch (error) {
    throw error;
  }
};

export const readService = async (id) => {
  try {
    if (!id) {
      throw {
        status: 404,
        message: "id missing",
      };
    }
    const note = await findById(id);

    return note;
  } catch (error) {
    throw error;
  }
};

export const updateService = async(item,id) => {
    try {
         if (!item) {
    throw {
      status: 404,
      message: "empty item",
    };
  } 
  if(!id){
    throw {
      status: 404,
      message: "id missing",
    };
  }
    const note  = await addItem(item,id)
    return note
    } catch (error) {
        throw error
    }

};



export const dltService = async(id) => {
    try {
         
  if(!id){
    throw {
      status: 404,
      message: "id missing",
    };
  }
    const note  = await deleteNote(id)
    return note
    } catch (error) {
        throw error
    }

};
