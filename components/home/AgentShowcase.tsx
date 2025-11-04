'use client';

import { useState } from 'react';
import { AI_AGENTS } from '@/lib/agents/agent-definitions';
import { AgentCategory } from '@/lib/agents/agent-types';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

export function AgentShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<AgentCategory>('mathematics');

  const categories: { id: AgentCategory; name: string; emoji: string }[] = [
    { id: 'mathematics', name: 'Mathematics', emoji: '🔢' },
    { id: 'programming', name: 'Programming', emoji: '💻' },
    { id: 'science', name: 'Science', emoji: '🔬' },
    { id: 'languages', name: 'Languages', emoji: '🌍' },
    { id: 'business', name: 'Business', emoji: '💼' },
    { id: 'engineering', name: 'Engineering', emoji: '⚙️' },
    { id: 'test-prep', name: 'Test Prep', emoji: '📝' },
    { id: 'career', name: 'Career', emoji: '🎯' },
  ];

  const categoryAgents = AI_AGENTS.filter(agent => agent.category === selectedCategory).slice(0, 6);

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Meet Your AI Tutors
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from 300+ specialized AI agents, each an expert in their field
          </p>
        </div>

        {/* Category selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              }`}
            >
              <span className="mr-2">{category.emoji}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Agents grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {categoryAgents.map((agent) => (
            <div
              key={agent.id}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
                  style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
                >
                  {agent.icon}
                </div>
                <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                  {agent.model}
                </span>
              </div>
              
              <h3 className="text-xl font-bold mb-2 text-gray-900">{agent.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{agent.description}</p>
              
              <div className="mb-4">
                <p className="text-xs font-semibold text-gray-500 mb-2">EXPERTISE</p>
                <div className="flex flex-wrap gap-1">
                  {agent.expertise.slice(0, 3).map((exp, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 bg-gray-100 rounded">
                      {exp}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/agents/${agent.id}`}
                className="flex items-center justify-between text-blue-600 hover:text-blue-700 font-medium"
              >
                <span>Start Learning</span>
                <ChevronRight size={20} />
              </Link>
            </div>
          ))}
        </div>

        {/* View all button */}
        <div className="text-center">
          <Link
            href="/agents"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
          >
            <span>Explore All 300+ Agents</span>
            <ChevronRight size={20} className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
