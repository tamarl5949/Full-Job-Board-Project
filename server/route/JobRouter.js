// JobRouter.js
import { Router } from "express";
import {
    getAllJobs,
    getJobById,
    getJobsByCategory,
    getJobsByExperience,
    getJobsByAdvertiser,
    addJob,
    updateJob,
    deleteJob
} from "../controller/JobController.js";
import { isJobOwner } from "../Middlaware/JobMiddlaware.js";
import bodyParser from "body-parser";
import cors from 'cors';
import { middlewareJwt } from "../function/jsonwebtoken.js";
import {MyFile} from '../Middlaware/multer.js'


const JobRoute = Router();
JobRoute.use(bodyParser.json());
JobRoute.use(cors());

JobRoute.get("/", getAllJobs);
JobRoute.get("/:id", getJobById);
JobRoute.get("/category/:categoryId", getJobsByCategory);
JobRoute.get("/experience/:exp", getJobsByExperience);
JobRoute.get("/advertiser/:advId", getJobsByAdvertiser);

JobRoute.post("/", middlewareJwt,MyFile.single('file'), addJob);
JobRoute.put("/:id/:advId", isJobOwner, updateJob);
JobRoute.delete("/:id/:advId", isJobOwner, deleteJob);


export default JobRoute;