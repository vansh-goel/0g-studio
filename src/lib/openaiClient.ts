import OpenAI from "openai";

if (!process.env.NEXT_PUBLIC_OPENAI_API_KEY) {
    console.warn(
        "OPENAI_API_KEY is not set. Image editing requests will fail until you configure it."
    );
}

export const openai = new OpenAI({
    apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
});

