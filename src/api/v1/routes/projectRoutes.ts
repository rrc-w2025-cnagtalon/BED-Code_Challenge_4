import express, { Router } from "express";
import { getProjects, addProject } from "../controllers/projectController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

//get all projects, everyone is authorized
router.get("/projects", authenticate, isAuthorized({ hasRole: ["admin", "lead", "developer"] }),getProjects);

//post a new project, only admin or lead is authroized 
router.post("/projects", authenticate, isAuthorized({ hasRole: ["admin", "lead"] }),addProject);

export default router;