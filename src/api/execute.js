

const express = require("express");
const router = express.Router();
const jobManager = require("../jobs/jobManager");
const runInDocker = require("../sandbox/runInDocker");


router.post("/execute", async (req, res) => 
    {
        const {code} = req.body;
        const jobId = jobManager.createJob(code);
        runInDocker(jobId, code);

        res.json({jobId, status: "pending"});
    });

    module.exports = router;