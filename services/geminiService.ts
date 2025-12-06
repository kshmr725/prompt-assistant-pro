import { GoogleGenAI } from "@google/genai";

// 這裡假設 sandbox 無法直接讀取 process.env，您可能需要暫時 hardcode 或者在 sandbox 環境變數設定
// 如果您想直接用，可以暫時寫成 const apiKey = "您的_API_KEY"; 
const apiKey = process.env.API_KEY || "AIzaSyDCdO6D1PZ3pM806P__hb8NriXGmRqbOt0"; // 注意：公開分享時請小心
const ai = new GoogleGenAI({ apiKey });

export const generateContent = async (
  model: string,
  prompt: string,
  history: { role: string; text: string }[] = []
): Promise<string> => {
  try {
    if (!apiKey) {
      console.warn("API Key is missing. Returning simulation.");
      return "Simulation: API Key is not configured in the environment variables.";
    }

    let fullPrompt = "";
    if (history.length > 0) {
        fullPrompt += "Previous conversation:\n";
        history.forEach(h => {
            fullPrompt += `${h.role === 'user' ? 'User' : 'Model'}: ${h.text}\n`;
        });
        fullPrompt += "\nCurrent Request:\n";
    }
    fullPrompt += prompt;

    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
    });

    return response.text || "No response generated.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return `Error: ${error.message || "Unknown error occurred"}`;
  }
};

export const optimizePrompt = async (
  model: string,
  currentInputs: { role: string; context: string; task: string; format: string }
): Promise<any> => {
    if (!apiKey) return null;

    const prompt = `You are an expert Prompt Engineer. Please improve or generate a professional prompt based on the following inputs. 
    If inputs are empty, generate a random high-quality example. 
    Current Inputs: 
    Role: ${currentInputs.role}, 
    Context: ${currentInputs.context}, 
    Task: ${currentInputs.task}, 
    Format: ${currentInputs.format}. 
    
    Return ONLY a valid JSON object with keys: "role", "context", "task", "format". 
    Do not add markdown formatting like \`\`\`json.`;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });
        
        const text = response.text;
        if (!text) return null;
        
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(cleanText);
    } catch (e) {
        console.error("Optimization error", e);
        return null;
    }
}