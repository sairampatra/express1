import { addNote } from "../repository/CURDrepo"

export const createService = async(title,content)=>{
    try {
        if (!title){
            throw{
                status:404,
                message:"title require"
            }
        }
        if (!content) {
            throw{
                status:404,
                message:"content missing"
            }
        }
        const note = await addNote(title,content)
        return note
    } catch (error) {
        throw error
    }
}