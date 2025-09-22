import express from "express";
import {
  getProfile,
  followUser,
  searchUsers,
} from "../controllers/userController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/search", auth, searchUsers);
router.get("/:id", auth, getProfile);
router.post("/:id/follow", auth, followUser);

export default router;
