

const jobs = {};

module.exports =
{
    createJob(code)
    {
        const id = Math.random().toString(36).substring(2,10);
        jobs[id] = 
        {
            status: "pending",
            code,
            startTime: Date.now(),
            currentLine: null,
            output: "",
            error:""
        };
        return id;
    },

    updateJob(id,data)
    {
        Object.assign(jobs[id],data);
    },

    getJob(id) 
    {
        return jobs[id];
    }
}