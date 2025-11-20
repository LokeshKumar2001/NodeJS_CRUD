import express from "express";
import {
  getUsers,
  getUserById,
  addUser,
  updateUserById,
  deleteUserById,
} from "./userController.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", addUser);
router.put("/:id", updateUserById);
router.delete("/:id", deleteUserById);

export default router;
