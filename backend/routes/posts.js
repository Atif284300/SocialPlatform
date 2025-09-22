import express from "express";
import multer from "multer";
import {
  createPost,
  getFeed,
  likePost,
  commentPost,
  deletePost,
} from "../controllers/postController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/", auth, upload.single("image"), createPost);
router.get("/feed", auth, getFeed);
router.post("/:id/like", auth, likePost);
router.post("/:id/comment", auth, commentPost);
router.delete("/:id", auth, deletePost);

export default router;
