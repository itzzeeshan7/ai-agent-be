import dotenv from "dotenv";
dotenv.config();
import Groq from "groq-sdk";

console.log('API Key:', process.env.GROQ_API_KEY); 
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


function calculate(expression) {
  try {
    if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
      throw new Error("Invalid characters in expression");
    }
    const result = eval(expression);
    return `Result: ${result}`;
  } catch (err) {
    return `Error evaluating expression: ${err.message}`;
  }
}


const functions = [
  {
    name: "calculate_math_expression",
    description: "Evaluate a simple math expression",
    parameters: {
      type: "object",
      properties: {
        expression: {
          type: "string",
          description: "The math expression to evaluate",
        },
      },
      required: ["expression"],
    },
  },
];

export const handleChat = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const chatResponse = await groq.chat.completions.create({
      model: "llama3-70b-8192",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant that can calculate math expressions if needed.",
        },
        { role: "user", content: message },
      ],
    });

    return res.json({ reply: chatResponse.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
};
