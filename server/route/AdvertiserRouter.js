// AdvertiserRouter.js
import { Router } from "express";
import { getAll, register, login } from "../controller/AdvertiserController.js";
import { checkExistingEmail } from "../Middlaware/AdvertiserMiddlaware.js";
import bodyParser from "body-parser";
import cors from 'cors';

const AdvertiserRoute = Router();
AdvertiserRoute.use(bodyParser.json());
AdvertiserRoute.use(cors());

AdvertiserRoute.get("/", getAll);
AdvertiserRoute.post("/register", checkExistingEmail, register);
AdvertiserRoute.get("/login/:email/:password", login);

export default AdvertiserRoute;