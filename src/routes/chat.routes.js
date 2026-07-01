import { Router } from "express";
import { sendMessage } from "../controllers/chat.controller.js";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Chat endpoint is ready",
    methods: ["POST"],
  });
});

router.post("/", sendMessage);

export default router;
