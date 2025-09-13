import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

let tasks: { id: number, title: string}[] = [];

// GET all tasks
app.get("/tasks", (req: Request, res: Response) => {
    res.json(tasks);
});

// POST new task
app.post("/tasks", (req: Request, res: Response) => {
    const { title } = req.body;
    const task = { id: tasks.length + 1, title };
    tasks.push(task);
    res.status(201).json(task);
});

// DELETE task
app.delete("/tasks/:id", (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter((t) => t.id !== id);
    res.status(204).send();
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Task Manager running on port ${port}`));
