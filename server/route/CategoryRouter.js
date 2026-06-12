// CategoryRouter.js
import { Router } from "express";
import { getAll, addCategory } from "../controller/CategoryController.js";
import bodyParser from "body-parser";
import cors from 'cors';
import { middlewareJwt } from "../function/jsonwebtoken.js";

const CategoryRoute = Router();
CategoryRoute.use(bodyParser.json());
CategoryRoute.use(cors());

CategoryRoute.get("/", getAll);
CategoryRoute.post("/", middlewareJwt, addCategory);

export default CategoryRoute;