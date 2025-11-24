import  express from "express";

/**
 *
 *
 *
Requirements:
Backend (Node.js + Express):
- Create an Express server with the following endpoints:
  - GET /tasks - returns a JSON array of tasks.
  - POST /tasks - accepts a JSON body with { title: string } and adds a new task with completed: false.
  - PATCH /tasks/:id - toggles the completed status of the task with the given id.
- Tasks can be stored in-memory (no database required).
- Each task should have an id (unique identifier), title (string), and completed (boolean).

 */


/* type Task = {
    id: string;
    title: string;
    complete: boolean;
} */


let tasks = [];

let currentId = 0;

const app = express();

//- GET /tasks - returns a JSON array of tasks.
app.get("/task", async (req, res, next) => {
  try {
    return res.json(tasks)
  }catch(err){
    return res.status(404).json({message: err})
  }
})

//- POST /tasks - accepts a JSON body with { title: string } and adds a new task with completed: false.
app.post("/task", async (req, res, next) => {
  const { title} = req.body;

  if (!title){
    return res.status(400).json({error: "Title is required"})
  }

  const newTask = {
    id: currentId++,
    title,
    completed: false
  }

  tasks.push(newTask);
  return res.status(200).json(newTask);

});

//- PATCH /tasks/:id - toggles the completed status of the task with the given id.
app.patch("/task:id", async (req, res, next) => {
 const taskId = req.params.id;

 const task = task.find((t)=> t.id == taskId);
  if (!task){
    return res.status(404).json({error: "Task not found"});
  }

  task.completed = !task.completed;
  res.json(task);
});


const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running in port: ${PORT}`)
})