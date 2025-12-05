import { Hono } from "hono";
import {zValidator} from '@hono/zod-validator';
import z from "zod";
import kafkaConfig from "../config/kafka.config";

const app = new Hono();

app.post('/create-post', 
    zValidator("json", z.object({
        title: z.string(),
        content: z.string(),
    })),
    async (c) =>{
        const { title, content } = c.req.valid("json");

        try {
            await kafkaConfig.sentToTopic("posts", JSON.stringify({ title, content }));
            return c.json({ message: "Post created successfully" }, 201);
        } catch (error) {
            console.error("Error sending post to topic:", error);
            return c.json({ message: "Failed to create post" }, 500);
        }
})

export default app;