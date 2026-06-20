import { Router } from "express";
import { getStudents } from "./students.controller";
const router = Router();
router.get("/",getStudents);
export default router;