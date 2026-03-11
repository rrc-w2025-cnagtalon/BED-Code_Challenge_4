import { Request, Response, NextFunction } from "express";
import {getAllProjects, createNewProject} from "../services/projectService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

// GET all projects
export const getProjects = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const projects = getAllProjects();
        
        res.status(HTTP_STATUS.OK).json({
            message: "Projects retrieved",
            count: projects.length,
            data: projects
        });
    } catch (error) {
        next(error);
    }
};

// POST a new project
export const addProject = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, status } = req.body;

        const newProject = createNewProject(name, status);

        res.status(HTTP_STATUS.CREATED).json({
            message: "Project created",
            data: newProject
        });
    } catch (error) {
        next(error);
    }
};