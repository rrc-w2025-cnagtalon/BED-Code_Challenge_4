import { initializeApp, cert } from "firebase-admin/app";
import { getAuth, Auth } from "firebase-admin/auth";
import { getFirestore, Firestore } from "firebase-admin/firestore";

const serviceAccount = require("../config/serviceKey.json");

initializeApp({
    credential: cert(serviceAccount),
});

const auth: Auth = getAuth();
const db: Firestore = getFirestore();

export { auth, db };