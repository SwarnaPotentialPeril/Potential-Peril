import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { CheckedState, VerificationProcess } from '../types';

interface RiskAssessmentParams {
  score: number;
  checkedPoints: { processName: string; pointName: string }[];
}

export async function generateRiskAssessment(
  params: RiskAssessmentParams
): Promise<string> {
  // CRITICAL: New instance before each call to ensure latest API key if applicable (though for this app, API_KEY is static from env).
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-2.5-flash'; // Using flash model for text generation

  const checkedPointsList = params.checkedPoints
    .map((p) => `- ${p.pointName} (${p.processName})`)
    .join('\n');

  const prompt = `
  You are an expert risk assessment AI for employee verification.
  An employee's verification score has been calculated as ${params.score} out of 100.
  The following verification points were successfully checked:
  ${checkedPointsList || 'No points were checked.'}

  Based on this score and the checked points, provide a concise risk assessment.
  Consider a score below 50 as 'High Risk', 50-75 as 'Moderate Risk', and above 75 as 'Low Risk'.
  Elaborate briefly on why the score indicates this risk level, mentioning the positive aspects from checked items, and potential areas for concern if the score is low.
  Make it professional and actionable.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 250,
      },
    });
    return response.text;
  } catch (error: any) {
    console.error('Error generating risk assessment from Gemini:', error);
    // Basic retry logic (simple, not exponential backoff as per prompt, but sufficient for this example)
    if (error.status === 429 || error.status >= 500) {
      console.warn('Retrying Gemini API call due to server error...');
      await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds before retry
      try {
        const response: GenerateContentResponse = await ai.models.generateContent({
          model: model,
          contents: prompt,
          config: {
            temperature: 0.7,
            maxOutputTokens: 250,
          },
        });
        return response.text;
      } catch (retryError) {
        console.error('Retry failed:', retryError);
        return `Failed to generate assessment after retry: ${
          (retryError as Error).message || 'Unknown error'
        }`;
      }
    }
    return `Failed to generate assessment: ${error.message || 'Unknown error'}`;
  }
}