


const { exec } = require("child_process");
const jobManager = require("../jobs/jobManager");

module.exports = function(jobId, code) {
    const safeCode = code.replace(/"/g, '\\"');

    exec(
        `docker run --rm -e CODE="${safeCode}" python-runner`,
        (err, stdout, stderr) => {
            jobManager.updateJob(jobId, {
                status: "finished",
                endTime: Date.now(),
                output: stdout,
                error: stderr
            });
        }
    );
};
