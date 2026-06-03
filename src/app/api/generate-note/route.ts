import { NextRequest, NextResponse } from 'next/server';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export async function POST(req: NextRequest) {
  if (!OPENAI_API_KEY) {
    return NextResponse.json(
      { error: 'OpenAI API key not configured' },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { prompt } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.5,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return NextResponse.json(error, { status: response.status });
    }

    const data = await response.json();
    const clinicalNote = data.choices[0]?.message?.content || '';

    // Parse the response
    const ccMatch = clinicalNote.match(/CHIEF_COMPLAINT:\s*(.+?)(?=HPI:|$)/s);
    const hpiMatch = clinicalNote.match(/HPI:\s*(.+?)$/s);

    const chiefComplaint = ccMatch ? ccMatch[1].trim() : '';
    const hpi = hpiMatch ? hpiMatch[1].trim() : '';

    return NextResponse.json({
      chiefComplaint,
      hpi,
      raw: clinicalNote,
    });
  } catch (error) {
    console.error('Clinical note API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate clinical note' },
      { status: 500 }
    );
  }
}
