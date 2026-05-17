import OpenAI from "openai";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.openai_api_key,
});

const mongo = new MongoClient(process.env.mongo_uri);
await mongo.connect();

const db = mongo.db("support_agent");
const cacheCol = db.collection("cache");
const logsCol = db.collection("logs");

export async function supportAgent(userMessage) {
    const cached = await cacheCol.findOne({
        question: { $regex: userMessage, $options: "i" },
    });

    if (cached) {
        await logsCol.insertOne({
            question: userMessage,
            answer: cached.answer,
            source: "cache",
            time: new Date(),
        });

        return cached.answer;
    }

    const res = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: "You are a helpful technical support agent.",
            },
            { role: "user", content: userMessage },
        ],
    });

    const answer = res.choices[0].message.content;

    await cacheCol.insertOne({ question: userMessage, answer });
    await logsCol.insertOne({
        question: userMessage,
        answer,
        time: new Date(),
    });

    return answer;
}