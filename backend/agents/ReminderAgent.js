import OpenAI from "openai";
import cron from "node-cron";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.openai_api_key,
});

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.gmail_user,
        pass: process.env.gmail_pass,
    },
});

export async function reminderAgent(message, email) {
    const res = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: `Return JSON only:
{"task":"","date":"YYYY-MM-DD","time":"HH:mm"}`,
            },
            { role: "user", content: message },
        ],
    });

    const data = JSON.parse(res.choices[0].message.content);

    const [y, m, d] = data.date.split("-");
    const [h, min] = data.time.split(":");

    cron.schedule(`${min} ${h} ${d} ${m} *`, async () => {
        await transporter.sendMail({
            from: process.env.gmail_user,
            to: email,
            subject: "Reminder ⏰",
            text: data.task,
        });

        console.log("Reminder sent!");
    });

    return data;
}
