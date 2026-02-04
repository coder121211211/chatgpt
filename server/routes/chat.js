import express from "express";
import auth from "../middleware/auth.js";

const router = express.Router();

const sampleThreads = [
  {
    id: "thread-1",
    name: "Weekend Plans",
    participants: ["alex", "maya"],
    lastMessage: "Saturday brunch?",
    updatedAt: new Date().toISOString()
  },
  {
    id: "thread-2",
    name: "Design Team",
    participants: ["jordan", "kai"],
    lastMessage: "Shared the new mockups.",
    updatedAt: new Date().toISOString()
  }
];

router.get("/threads", auth, async (req, res) => {
  res.json({ threads: sampleThreads });
});

router.get("/messages/:threadId", auth, async (req, res) => {
  const { threadId } = req.params;
  res.json({
    threadId,
    messages: [
      {
        id: "msg-1",
        sender: "alex",
        body: "Hey! Ready to catch up?",
        createdAt: new Date().toISOString()
      },
      {
        id: "msg-2",
        sender: "maya",
        body: "Absolutely!",
        createdAt: new Date().toISOString()
      }
    ]
  });
});

export default router;
