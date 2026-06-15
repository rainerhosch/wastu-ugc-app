import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const PRODUCT_VIBE_MAP: Record<string, string> = {
  'segar': 'surrounded by splashing crisp water droplets, wet surface background reflection, natural morning sunlight, high commercial production values, professional studio lighting',
  'creamy': 'placed on a soft smooth pastel background, studio volumetric lighting, soft dream-like ambient occlusion, abstract aesthetic plaster blocks',
  'juicy': 'surrounded by sliced fresh juicy oranges and lemons, colorful popping background, water droplets, bright studio commercial lighting, premium summer vibes',
  'mewah': 'placed on a dark premium marble countertop, high contrast dramatic studio lighting, subtle golden glitter or glowing elements in dark environment, luxury catalog aesthetic',
  'minimalis': 'placed on an elegant plaster pedestal, warm minimalist aesthetic background, beautiful window shadow projection, architectural details, sand and dry palm leaf decoration',
  'rustic': 'placed on a textured rustic wooden kitchen table, cozy warm lights, out-of-focus cozy kitchen interior background, warm morning vibe'
};

export async function POST(req: Request) {
  try {
    const { baseImage, description, category, ratio, vibe, apiKey } = await req.json();

    if (!apiKey) {
      return NextResponse.json({ error: 'API Key is required' }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });
    let baseImageDescription = '';

    // Step 1: If user provided a base image, describe it using Gemini ("Nano Banana" pipeline simulation)
    if (baseImage) {
      // Remove data:image/jpeg;base64, prefix
      const base64Data = baseImage.split(',')[1];
      const mimeType = baseImage.split(';')[0].split(':')[1];
      
      const describePrompt = "Describe the main product in this image in a single short sentence, focusing on its physical appearance (shape, color, material, labels). Ignore the background.";
      
      const descResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          describePrompt,
          { inlineData: { data: base64Data, mimeType } }
        ]
      });
      
      baseImageDescription = descResponse.text || '';
    }

    // Step 2: Generate the new product photo using Imagen 3
    const vibePrompt = PRODUCT_VIBE_MAP[vibe] || PRODUCT_VIBE_MAP['segar'];
    
    let finalPrompt = `A high-end commercial product photograph. Category: ${category}. `;
    if (baseImageDescription) {
      finalPrompt += `The product is ${baseImageDescription}. `;
    }
    if (description) {
      finalPrompt += `Details: ${description}. `;
    }
    finalPrompt += `Setting: ${vibePrompt}. Shot on 85mm lens, photorealistic, 8k resolution, masterpiece.`;

    const response = await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: finalPrompt,
        config: {
            numberOfImages: 1,
            aspectRatio: ratio === '1:1' ? '1:1' : ratio === '16:9' ? '16:9' : ratio === '9:16' ? '9:16' : '4:3',
            outputMimeType: 'image/jpeg',
        }
    });

    const imageBytes = response.generatedImages?.[0]?.image?.imageBytes;
    
    if (!imageBytes) {
      throw new Error('No image generated');
    }

    return NextResponse.json({ image: imageBytes });

  } catch (error: any) {
    console.error('Product generation error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
