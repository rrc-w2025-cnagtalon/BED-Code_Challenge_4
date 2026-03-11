import { Router } from 'express';
import { setUserClaims } from "../controllers/adminController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const adminRoutes: Router = Router();

adminRoutes.post('/setClaims', authenticate, isAuthorized({ hasRole: ['admin'] }), setUserClaims);

export default adminRoutes;