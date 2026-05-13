import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export const getVetAdvice = async (symptoms: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          text: `You are an expert livestock veterinary assistant specializing in East African agriculture, specifically Tanzania. 
          A farmer is reporting symptoms in their livestock. 
          Symptoms: ${symptoms}
          
          Provide a structured response in Swahili and English:
          1. Possible conditions.
          2. Immediate actions to take.
          3. When to call a local vet.
          4. Preventive measures.
          
          Keep the language simple and practical for smallholder farmers. 
          DISCLAIMER: State clearly that this is AI advice and a physical vet visit is always recommended for serious issues.`
        }
      ],
      config: {
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Samahani, kuna tatizo katika mfumo wa AI. Tafadhali jaribu tena baadaye. (Sorry, there was an AI system error. Please try again later.)";
  }
};
