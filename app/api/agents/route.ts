import { NextRequest, NextResponse } from 'next/server';
import { ALL_AGENTS, getAgentsByCategory, searchAgents } from '@/lib/agents/agent-definitions';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    const query = searchParams.get('query');
    const limit = searchParams.get('limit');

    let agents = ALL_AGENTS;

    // Filter by category
    if (category && category !== 'all') {
      agents = getAgentsByCategory(category);
    }

    // Search by query
    if (query) {
      agents = searchAgents(query);
    }

    // Limit results
    if (limit) {
      const limitNum = parseInt(limit, 10);
      agents = agents.slice(0, limitNum);
    }

    return NextResponse.json({
      success: true,
      count: agents.length,
      data: agents,
    });
  } catch (error) {
    console.error('Agents API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
