
---

```markdown
#  Online Code Compiler API  
A lightweight, Docker‑powered code execution engine built with Node.js.  
It safely runs user‑submitted code inside isolated containers and returns the output through a clean REST API.

---

##  Features

- **Docker sandbox** for safe code execution  
- **Job system** with unique job IDs  
- **Status polling** for asynchronous execution  
- **Python runner** (extensible for more languages)  
- **REST API** for sending code and retrieving results 

---

## Tech Stack

- **Node.js + Express** — API backend  
- **Docker** — sandboxed execution  
- **Python** — first supported language  
- **Nodemon** — auto‑restart during development  

---

## Project Structure

```
online-code-compiler-api/
│
├── src/
│   ├── api/
│   │   ├── execute.js
│   │   └── status.js
│   ├── jobs/
│   │   └── jobManager.js
│   ├── sandbox/
│   │   └── runInDocker.js
│   └── server.js
│
├── docker/
│   └── python-runner/
│       ├── Dockerfile
│       └── runner.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
|
├── package-lock.json
├── package.json
└── README.md
```

---

## Installation

### 1. Clone the repository

```
git clone `https://github.com/YourUsername/online-code-compiler-api.git` [(github.com in Bing)](https://www.bing.com/search?q="https%3A%2F%2Fgithub.com%2FYourUsername%2Fonline-code-compiler-api.git")
cd online-code-compiler-api
```

### 2. Install dependencies

```
npm install
```

### 3. Start the API

```
npx nodemon src/server.js
```

You should see:

```
API running on port 3000
```

---

## Docker Setup

### Build the Python runner image:

```
docker build -t python-runner ./docker/python-runner
```

---

##  API Usage

### **POST /api/execute**

Send code to be executed.

**Request Body:**

```json
{
  "code": "print('Hello from API')"
}
```

**Response:**

```json
{
  "jobId": "abc123",
  "status": "queued"
}
```

---

### **GET /api/status/:jobId**

Check execution status.

## License

MIT License — free to use, modify, and distribute.

```

---
