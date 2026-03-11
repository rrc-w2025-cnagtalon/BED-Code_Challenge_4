import { Request, Response, NextFunction } from "express";
import { auth } from "../../../../config/firebaseConfig";
import { UserRecord } from "firebase-admin/auth";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const setUserClaims = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { uid, claims } = req.body;

        const user: UserRecord = await auth.getUser(uid);
        
        await auth.setCustomUserClaims(uid, claims);

        res.status(HTTP_STATUS.OK).send("Ok");
    } catch (error) {
        next(error);
    }
};