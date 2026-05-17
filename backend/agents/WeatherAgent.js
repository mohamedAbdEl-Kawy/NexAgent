import axios from "axios";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.openai_api_key,
});

async function getWeather(city) {
    const url = `https://api.weatherapi.com/v1/current.json?key=${process.env.weather_api_key}&q=${city}`;

    const res = await axios.get(url);

    return {
        city: res.data.location.name,
        country: res.data.location.country,
        temp: res.data.current.temp_c,
        desc: res.data.current.condition.text,
        humidity: res.data.current.humidity,
        wind_kph: res.data.current.wind_kph,
    };
}

export async function weatherAgent(msg) {
    const res = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: `Extract the city name from the user message.
Return ONLY valid JSON like:
{"city":"Cairo"}`,
            },
            {
                role: "user",
                content: msg,
            },
        ],
    });

    let city;

    try {
        city = JSON.parse(res.choices[0].message.content).city;
    } catch (err) {
        throw new Error("Failed to parse city from OpenAI response");
    }

    return await getWeather(city);
}
