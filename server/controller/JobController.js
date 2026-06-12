// JobController.js
import Job from "../model/job.js";

export const getAllJobs = (req, res) => {
    Job.find()
        .populate("category_code")
        .populate("advertiser_code", "email phone")
        .then((all) => { res.status(200).send(all) })
        .catch((e) => {
            res.status(500).send({ message: "שגיאת שרת בקבלת המשרות", error: e.message });
        });
};

export const getJobById = (req, res) => {
    Job.findById(req.params.id)
        .then((job) => { res.status(200).send(job) })
        .catch((e) => { res.status(404).send(e.message) });
};

export const getJobsByCategory = (req, res) => {
    Job.find({ category_code: req.params.categoryId })
        .then((jobs) => { res.status(200).send(jobs) })
        .catch((e) => { res.status(404).send(e.message) });
};

export const getJobsByExperience = (req, res) => {
    Job.find({ experience: { $lte: req.params.exp } })
        .then((jobs) => { res.status(200).send(jobs) })
        .catch((e) => { res.status(404).send(e.message) });
};

export const getJobsByAdvertiser = (req, res) => {
    Job.find({ advertiser_code: req.params.advId })
        .then((jobs) => { res.status(200).send(jobs) })
        .catch((e) => { res.status(404).send(e.message) });
};

export const addJob = (req, res) => {
    const { company_name, description, experience, category_code } = req.body;
    const jobData = {
        company_name,
        description,
        experience: Number(experience),
        category_code,
        advertiser_code: req.user?._id || req.user?.id || req.body.advertiser_code
    };
    if (req.file) {
        jobData.url = req.file.filename;
    } else {
        jobData.url = company_name + ".jpg";
    }
    const newJob = new Job(jobData);
    newJob.save()
        .then((saved) => {
            res.status(201).send(saved);
        })
        .catch((e) => {
            res.status(400).send({ message: "נכשל ביצירת משרה, ודא שכל שדות ה-Schema קיימים", error: e.message });
        });
};

export const updateJob = (req, res) => {
    Job.findByIdAndUpdate(req.params.id, req.body, { new: true })
        .then((updated) => { res.status(200).send(updated) })
        .catch((e) => { res.status(404).send(e.message) });
};

export const deleteJob = (req, res) => {
    Job.findByIdAndDelete(req.params.id)
        .then((deleted) => { res.status(200).send(deleted) })
        .catch((e) => { res.status(404).send(e.message) });
};