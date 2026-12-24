import { Router } from "express";
import { createShortURL, redirectUrl } from "../controllers/url.controller.js";

const router = Router();

router.route("/api/urls").post(createShortURL)
router.route("/:shortCode").get(redirectUrl)

export default router ;