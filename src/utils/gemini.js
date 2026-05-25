import { GoogleGenerativeAI } from "@google/generative-ai";

// IMPORTANT: In a production app, the API key should be handled on the server
// to avoid exposing it to the client.
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
  console.warn("Gemini API Key is missing! Please add VITE_GEMINI_API_KEY to your .env file.");
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

export const generateTableDescription = async (layoutData) => {
  const { config, items } = layoutData;
  const occasion = config.ambience || "casual";
  const plateList = items.filter(i => i.type === 'plate').map(p => p.data?.name || "Standard Plate");
  const cutleryList = items.filter(i => i.type !== 'plate').map(i => i.type);

  const prompt = `
    As an AI table styling expert, analyze this table setup:
    Occasion/Ambience: ${occasion}
    Plates used: ${plateList.join(", ")}
    Cutlery/Items: ${cutleryList.join(", ")}

    Provide a short, elegant styling report (max 100 words) describing why this setup works for the ${occasion} and how it could be further enhanced. 
    
    IMPORTANT: Suggest a "Top View" image prompt for an image generator. 
    The prompt MUST:
    1. Reflect the specific plates (${plateList.join(", ")}) and cutlery (${cutleryList.join(", ")}).
    2. Focus ONLY on the table setting and decor.
    3. EXPLICITLY FORBID any food or drinks in the scene.
    4. Mention the ${occasion} ambience (e.g. lighting, napkins, table texture).
    
    Format the response as JSON:
    {
      "report": "...",
      "imagePrompt": "..."
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean the response text to find JSON content
    let jsonStr = text;
    if (text.includes("```")) {
      const match = text.match(/```(?:json)?([\s\S]*?)```/);
      if (match) {
        jsonStr = match[1];
      }
    }
    
    jsonStr = jsonStr.trim();
    
    try {
      return JSON.parse(jsonStr);
    } catch (parseError) {
      console.warn("JSON Parse Error, attempting to fix string:", parseError);
      // Fallback: If it's not valid JSON, try to extract the values manually or return default
      return {
        report: text.substring(0, 300),
        imagePrompt: `A professional top-down photograph of a dining table set for a ${occasion}, featuring elegant plates, soft lighting, 8k resolution.`
      };
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      report: "The combination of selected plates and cutlery creates a unique atmosphere suited for your chosen occasion. Our AI suggests a minimalist approach with warm lighting to enhance the textures.",
      imagePrompt: `A professional top-down photograph of a dining table set for a ${occasion}, soft lighting, 8k resolution, cinematic lighting.`
    };
  }
};
