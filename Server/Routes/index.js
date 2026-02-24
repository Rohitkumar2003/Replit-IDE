import { Router } from "express";
import { cretateProjectLocally } from "../Controller/createProject.js";

const router = Router();

router.post('/locallyProject',cretateProjectLocally);

export default router;