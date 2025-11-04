import { NextRequest, NextResponse } from 'next/server';
import { aiService } from '@/lib/ai/ai-service';
import { getAgentById } from '@/lib/agents/agent-definitions';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { agentId, message, conversationHistory, language = 'en' } = body;

    if (!agentId || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: agentId and message' },
        { status: 400 }
      );
    }

    const agent = getAgentById(agentId);
    if (!agent) {
      return NextResponse.json(
        { error: 'Agent not found' },
        { status: 404 }
      );
    }

    const response = await aiService.query(
      agent,
      message,
      conversationHistory || [],
      language
    );

    return NextResponse.json({
      success: true,
      data: response,
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
