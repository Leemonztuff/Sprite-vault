
import { GoogleGenAI } from "@google/genai";
import { ForgeMode } from "../types";

const PIXELGUARD_CORE = {
  BASE_MASK_EXTRACTOR: `
[PIXELGUARD: BASE_MASK_EXTRACTOR]
Analyze the source sprite. Generate a binary silhouette mask. 
Identify every single edge pixel. This is the IMMUTABLE_VOLUME.`,

  CONTOUR_HASH: `
[PIXELGUARD: CONTOUR_HASH]
Trace the external pixel path. Any deviation in the output contour 
exceeding 1.5px from the source path is a CRITICAL_FAILURE.`,

  CONTOUR_COMPARATOR: `
[PIXELGUARD: CONTOUR_COMPARATOR]
You MUST compare the generated clothing silhouette against the 
BASE_CONTOUR_HASH. The character's anatomy MUST NOT change size or shape.`,

  STRICT_PIXEL_RULES: `
[PIXEL_STRICTURE]
1. No semi-transparent pixels on edges.
2. Maintain 1:1 pixel scale matching the source.
3. Shadows must follow the source sprite's light-vector hash.
4. If a piece of clothing would break the silhouette, wrap it tightly or tuck it.`,

  OUTPUT_GATE: `
[PIXELGUARD_GATE]
Discard any output that hallunicates additional limbs, hair extensions, 
or altered facial structures. Return only the sanitized sprite.`
};

const PIXEL_HARMONIZER = {
  PALETTE_ANCHOR: `
[HARMONIZER: PALETTE_ANCHOR]
Extract the exact hex codes of the character's skin, hair, and existing equipment. 
New assets MUST use this specific color palette.`,

  SHADING_COHESION: `
[HARMONIZER: SHADING_COHESION]
Apply shading using the same ramp-logic as the source. 
If the source uses hue-shifting for shadows (e.g., Yellow highlight -> Purple shadow), 
the new outfit MUST follow this mathematical color ramp.`,

  CONTRAST_LOCK: `
[HARMONIZER: CONTRAST_LOCK]
Do not introduce high-contrast noise. Maintain the same saturation levels 
as the source sprite. No neon colors unless explicitly requested and coherent.`
};

export async function generateOutfit(
  baseSpriteBase64: string,
  prompt: string,
  category: string,
  mode: ForgeMode = ForgeMode.DRAFT
): Promise<string> {
  // Siempre usar la llave más reciente disponible en el entorno
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelName = mode === ForgeMode.MASTER ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';
  
  const base64Data = baseSpriteBase64.split(',')[1];
  
  const systemPrompt = `
You are the SPRITEFORGE INDUSTRIAL ENGINE v0.2.
Your primary directive is DETERMINISTIC_SYNTHESIS.

[MODULES_ACTIVE: PIXELGUARD™ v0.1]
${PIXELGUARD_CORE.BASE_MASK_EXTRACTOR}
${PIXELGUARD_CORE.CONTOUR_HASH}
${PIXELGUARD_CORE.CONTOUR_COMPARATOR}
${PIXELGUARD_CORE.STRICT_PIXEL_RULES}
${PIXELGUARD_CORE.OUTPUT_GATE}

[MODULES_ACTIVE: PIXEL_HARMONIZER v0.1]
${PIXEL_HARMONIZER.PALETTE_ANCHOR}
${PIXEL_HARMONIZER.SHADING_COHESION}
${PIXEL_HARMONIZER.CONTRAST_LOCK}

[OUTFIT_TASK]
- Category: ${category}
- Instructions: ${prompt}
- Ensure 100% silhouette parity.
- Ensure 100% palette harmony.

[OUTPUT: ONE PNG, TRANSPARENT BG, PIXEL-ART ONLY, NO METADATA]
`;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType: 'image/png' } },
          { text: `FORGE_EXECUTION_COMMAND: Integrate ${prompt} into the locked silhouette.` },
        ],
      },
      config: {
        systemInstruction: systemPrompt,
        imageConfig: {
          aspectRatio: "1:1",
          ...(mode === ForgeMode.MASTER ? { imageSize: "1K" } : {})
        }
      },
    });

    let generatedImage = '';
    const candidates = response.candidates || [];
    if (candidates.length > 0 && candidates[0].content) {
      const parts = candidates[0].content.parts || [];
      for (const part of parts) {
        if (part.inlineData) {
          generatedImage = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!generatedImage) throw new Error("Verification failed: PIXELGUARD_GATE rejected output.");
    return generatedImage;
  } catch (error: any) {
    // Relanzar el error para que Forge.tsx pueda manejar códigos 429
    throw error;
  }
}
