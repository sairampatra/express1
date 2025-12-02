import { createService } from "../service/CURDservice";

export const create = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = await createService(title, content);
    return res.status(201).json({
      success: true,
      note,
      message: "note created",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "createController",
    });
  }
};
