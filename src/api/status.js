


const express = require("express");
const router = express.Router();
const jobManager = require("../jobs/jobManager");

router.get("/status/:id", (req,res)=> {
    const job = jobManager.getJob(req.params.id);
    res.json(job);
});

module.exports = router;