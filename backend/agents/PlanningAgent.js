import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.openai_api_key,
});

export async function planningAgent(task) {
    const planRes = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: "Return JSON only {steps:[...]}",
            },
            {
                role: "user",
                content: `Break this task into steps: ${task}`,
            },
        ],
    });

    const { steps } = JSON.parse(planRes.choices[0].message.content);

    const results = [];

    for (const step of steps) {
        const stepRes = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "user",
                    content: `Execute: ${step}`,
                },
            ],
        });

        results.push({
            step,
            result: stepRes.choices[0].message.content,
        });
    }

    const final = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "user",
                content: `Summarize: ${JSON.stringify(results)}`,
            },
        ],
    });

    return final.choices[0].message.content;
}
