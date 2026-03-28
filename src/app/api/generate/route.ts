import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
function getDeepSeekClient() { return new OpenAI({ baseURL: 'https://api.deepseek.com/v1', apiKey: process.env.DEEPSEEK_API_KEY || '' }); }
export async function POST(req: NextRequest) {
  try {
    const { useCase, inputMethod, outputType, interactionStyle, environment } = await req.json();
    const prompt = `You are an expert spatial computing UX designer. Design a spatial computing interface system for:
- Use Case: ${useCase || 'Collaborative design review'}
- Input Method: ${inputMethod || 'Eye tracking + hand gestures + voice'}
- Output Type: ${outputType || 'Mixed reality overlay + dedicated display'}
- Interaction Style: ${interactionStyle || 'Minimal, context-aware, non-intrusive'}
- Environment: ${environment || 'Open office / shared workspace'}

Provide:
1. Interface Design Philosophy & Core Principles
2. Spatial Layout Architecture (near, mid, far field interactions)
3. Gestural Vocabulary & Command Set (with descriptions of each gesture)
4. Voice Command Taxonomy
5. Visual Design System (colors, typography, iconography, spatial UI components)
6. Information Density & Fatigue Management
7. Accessibility & Inclusive Design Features
8. Multi-user Collaboration Patterns
9. Contextual Awareness & AI-assisted Adaptation
10. Device Compatibility Matrix (Apple Vision Pro, Meta Quest, HoloLens)
11. Performance Optimization Guidelines
12. Prototype Testing Plan

Format with clear markdown sections.`;
    const completion = await getDeepSeekClient().chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.7, max_tokens: 2000 });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || 'No response.' });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
