import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const LOGO_PROMPT_MAP: Record<string, string> = {
  'minimalis': 'minimalist, flat design, clean geometric shape, elegant modern corporate identity vector style, high contrast, solid dark premium brand background',
  'mewah': 'ultra-luxury elegant gold leaf branding monogram logo, high-end look, deep corporate marble background, royal style emblem crest',
  'ceria': 'playful, colorful friendly mascot branding mark, modern rounded cartoon style, vibrant primary colors',
  'vintage': 'vintage hand-drawn retro badge logo, heritage typography label style, distressed organic color palette, rustic look',
  'tech': 'futuristic tech brand emblem, glowing neon amber accents, geometric hardware structures, high-tech engineering style',
  'organik': 'eco-friendly botanical brand badge logo, soft gold leaf accents, leaf silhouette, natural organic cosmetics style'
};

export async function POST(req: Request) {
  try {
    const { brandName, slogan, styleId, logoType, apiKey } = await req.json();

    if (!apiKey) {
      return NextResponse.json({ error: 'API Key is required' }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const stylePrompt = LOGO_PROMPT_MAP[styleId] || LOGO_PROMPT_MAP['minimalis'];
    let fullPrompt = `A professional logo design. Type: ${logoType}. Style: ${stylePrompt}.`;
    
    if (brandName) fullPrompt += ` The logo prominently features the text "${brandName}".`;
    if (slogan) fullPrompt += ` It also includes the slogan "${slogan}" in smaller elegant text.`;

    fullPrompt += " High quality, masterpiece, vector graphic style, centered.";

    const response = await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: fullPrompt,
        config: {
            numberOfImages: 1,
            aspectRatio: '1:1',
            outputMimeType: 'image/jpeg',
        }
    });

    const imageBytes = response.generatedImages?.[0]?.image?.imageBytes;
    
    if (!imageBytes) {
      throw new Error('No image generated');
    }

    return NextResponse.json({ image: imageBytes });

  } catch (error: any) {
    console.error('Logo generation error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
