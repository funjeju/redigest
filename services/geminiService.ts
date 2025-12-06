import { GoogleGenAI, Type } from "@google/genai";
import { UserStyle } from "../types";

// In a real app, this would be validated. 
// For this demo, we assume the environment variable or a placeholder is present.
const apiKey = process.env.API_KEY || "YOUR_API_KEY_HERE";
const ai = new GoogleGenAI({ apiKey });

export const generateStyleVariation = async (
  originalText: string,
  targetStyle: UserStyle,
  language: 'ko' | 'en'
): Promise<string> => {
  if (targetStyle === UserStyle.Original) return originalText;

  let systemInstruction = "";
  
  if (language === 'ko') {
      switch (targetStyle) {
        case UserStyle.Z:
          systemInstruction = "You are a Gen Z translator. Rewrite the following text into Korean Gen Z slang/style. Use emojis, informal language, short sentences, and trending Korean internet slang. Keep the meaning but change the vibe completely. OUTPUT MUST BE IN KOREAN.";
          break;
        case UserStyle.M:
          systemInstruction = "You are a Millennial translator. Rewrite the following text into a professional yet blog-friendly Korean Millennial style. Balanced, slightly emotional but logical, use hashtags if appropriate. OUTPUT MUST BE IN KOREAN.";
          break;
        case UserStyle.X:
          systemInstruction = "You are a Gen X translator. Rewrite the following text into a formal, authoritative, and respectful Korean style. Use complete sentences, avoid slang, and focus on facts and clarity. OUTPUT MUST BE IN KOREAN.";
          break;
      }
  } else {
      switch (targetStyle) {
        case UserStyle.Z:
          systemInstruction = "You are a Gen Z translator. Rewrite the following text into English Gen Z slang (e.g., brainrot, tiktok slang, no caps). Use emojis and trending internet slang. Keep the meaning but change the vibe completely. OUTPUT MUST BE IN ENGLISH.";
          break;
        case UserStyle.M:
          systemInstruction = "You are a Millennial translator. Rewrite the following text into a typical English Millennial style (e.g., Buzzfeed style, 'adulting', overuse of 'literally', coffee culture). Balanced and slightly dramatic. OUTPUT MUST BE IN ENGLISH.";
          break;
        case UserStyle.X:
          systemInstruction = "You are a Gen X translator. Rewrite the following text into a cynical, direct, and slightly formal English style. No nonsense, straight to the point, maybe a bit of 'whatever' attitude but professional. OUTPUT MUST BE IN ENGLISH.";
          break;
      }
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: originalText,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || (language === 'ko' ? "변환에 실패했습니다." : "Transformation failed.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'ko' 
        ? "AI 서비스 연결에 실패했습니다. 잠시 후 다시 시도해주세요." 
        : "Failed to connect to AI service. Please try again later.";
  }
};

export const generateCreativeMedia = async (
  summary: string,
  type: 'video_script' | 'webtoon_prompt',
  language: 'ko' | 'en'
): Promise<string> => {
  const model = "gemini-2.5-flash";
  let prompt = "";
  
  const langInstruction = language === 'ko' ? "OUTPUT MUST BE IN KOREAN." : "OUTPUT MUST BE IN ENGLISH.";

  if (type === 'video_script') {
    prompt = `Create a 30-second TikTok/Reels video script based on this text. 
    Format it with:
    [Scene]: Visual description
    [Audio]: Spoken text or sound effect
    Keep it engaging and fast-paced.
    ${langInstruction}
    Source Text: ${summary}`;
  } else {
    prompt = `Create a detailed Stable Diffusion or Midjourney prompt to visualize this story as a webtoon scene. 
    Include details about art style (e.g., Manhwa style), lighting, camera angle, and character appearance.
    ${langInstruction}
    Source Text: ${summary}`;
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.8,
      }
    });
    return response.text || (language === 'ko' ? "생성 실패" : "Generation failed");
  } catch (error) {
    console.error("Gemini Gen Error:", error);
    throw error;
  }
};