import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Sends a request to Gemini to replace the screen content in the base image
 * with the content of the replacement image.
 */
export const swapScreenContent = async (
  baseImageBase64: string,
  baseImageMimeType: string,
  replacementImageBase64: string,
  replacementImageMimeType: string
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash-image';

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: "You are an expert photo editor. I will provide two images. The first image is the 'Base Scene' containing a screen (TV, monitor, or projection). The second image is the 'New Content'. Your task is to realistically replace the content of the screen in the Base Scene with the New Content image. \n\nRequirements:\n1. Identify the screen area in the first image.\n2. Warp and perspective-correct the second image to fit perfectly inside that screen area.\n3. Adjust lighting, reflections, and color grading so the new content looks like it is actually being displayed on that screen in that room.\n4. Do not alter the rest of the room or the people.\n5. Return only the modified image."
          },
          {
            inlineData: {
              mimeType: baseImageMimeType,
              data: baseImageBase64
            }
          },
          {
            inlineData: {
              mimeType: replacementImageMimeType,
              data: replacementImageBase64
            }
          }
        ]
      }
    });

    // Extract the generated image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data returned from the model.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};