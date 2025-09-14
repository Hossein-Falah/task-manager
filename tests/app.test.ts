import request from "supertest";
import app from "../src/app";

describe("Task Manager API", () => {
    it("should return empty task list", async () => {
        const res = await request(app).get("/tasks");
        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });

    it("should create a new task", async () => {
        const res = await request(app).post("/tasks").send({ title: "Test Task" });
        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty("id");
        expect(res.body.title).toBe("Test Task");
    });

    it("should delete a task", async () => {
        const task = await request(app).post("/tasks").send({ title: "Delete Me" });

        const res = await request(app).delete(`/tasks/${task.body.id}`);
        expect(res.status).toBe(204);
    });
});
