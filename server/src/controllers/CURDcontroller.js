import { createService , dltService, readService ,updateService} from "../service/CURDservice.js";

export const create = async (req, res) => {
  try {
    const { title } = req.body;
    const note = await createService(title);
    return res.status(201).json({
      success: true,
      note,
      message: "note created",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "createController",
    });
  }
};

export const update = async (req, res) => {
  try {
    const {item}=req.body
    const {id} = req.params;
    const note  = await updateService(item ,id)
    res.status(201).json({
      success:true,
      note,
      message:"note Updated"
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "updateControl",
    });
  }
};

export const read = async (req, res) => {
  try {
    const {id} = req.params;
    const note  = await readService(id)
    return res.status(201).json({
      success:true,
      note,
      message:"here is your note"
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "readControl",
    });
  }
};



export const dlt = async(req,res)=>{
try{
 const {id} = req.params;
    const note  = await dltService(id)
    return res.status(201).json({
      success:true,
      note,
      message:"note deleted"
    })
}catch(error){
  console.log(error)
  return res.status(500).json({
      success: false,
      message: "deleteControl",
    });
}
}