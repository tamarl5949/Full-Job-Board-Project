// JobMiddlaware.js
import Job from "../model/job.js";

export const isJobOwner = (req, res, next) => {
    const { id, advId } = req.params;
    Job.findById(id)
        .then((job) => {
            if (!job)
                return res.status(404).send("המשרה לא נמצאה");
            if (job.advertiser_code.toString() !== advId) {
                return res.status(403).send("אין לך הרשאה לבצע שינויים במשרה שלא שייכת לך!");
            }
            next();
        })
        .catch((e) => res.status(500).send(e.message));
};
