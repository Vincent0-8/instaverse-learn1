import { Router } from "express";
import { getStories, createStory, updateStory, deleteStory, likeStory } from "../controllers/stories.js";
import authentication from "../middlewares/authentication.js";

const router = Router();

//note: singkatnya, untuk mengakses route ini, user harus login terlebih dahulu
//dan untuk mengedit, menghapus, dan like story, perlu token 
//token fungsinya untuk memverifikasi user 
//note, artinya user yang login itu user yang asli bukan user gadungan

 
router.get("/", getStories);
router.post("/", authentication, createStory);
router.patch("/:id", authentication, updateStory);
router.delete("/:id", authentication, deleteStory);
router.patch("/:id/likeStory", authentication, likeStory);

export default router;