'use client';

import { useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { ALL_AGENTS, getAgentsByCategory, searchAgents } from '@/lib/agents/agent-definitions';
import { AgentCategory } from '@/lib/agents/agent-types';
import { Search, Filter } from 'lucide-react';
import Link from 'next/link';

export default function AgentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AgentCategory | 'all'>('all');

  const categories: { id: AgentCategory | 'all'; name: string; emoji: string }[] = [
    { id: 'all', name: 'All Agents', emoji: '🎯' },
    { id: 'mathematics', name: 'Mathematics', emoji: '🔢' },
    { id: 'programming', name: 'Programming', emoji: '💻' },
    { id: 'science', name: 'Science', emoji: '🔬' },
    { id: 'languages', name: 'Languages', emoji: '🌍' },
    { id: 'business', name: 'Business', emoji: '💼' },
    { id: 'engineering', name: 'Engineering', emoji: '⚙️' },
    { id: 'test-prep', name: 'Test Prep', emoji: '📝' },
    { id: 'career', name: 'Career', emoji: '🎯' },
    { id: 'arts', name: 'Arts', emoji: '🎨' },
    { id: 'health', name: 'Health', emoji: '🏥' },
    { id: 'social-sciences', name: 'Social Sciences', emoji: '🧠' },
    { id: 'research', name: 'Research', emoji: '🔬' },
  ];

  const filteredAgents = searchQuery
    ? searchAgents(searchQuery)
    : selectedCategory === 'all'
    ? ALL_AGENTS
    : getAgentsByCategory(selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />
      
      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI Learning Agents
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from {ALL_AGENTS.length}+ specialized AI agents, each an expert in their domain
            </p>
          </div>

          {/* Search and filters */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search agents by name, expertise, or capability..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none text-lg"
              />
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setSearchQuery('');
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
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
          </div>

          {/* Results count */}
          <div className="mb-6 text-center text-gray-600">
            Showing {filteredAgents.length} agent{filteredAgents.length !== 1 ? 's' : ''}
          </div>

          {/* Agents grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map((agent) => (
              <Link
                key={agent.id}
                href={`/agents/${agent.id}`}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="w-14 h-14 rounded-lg flex items-center justify-center text-2xl"
                    style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
                  >
                    {agent.icon}
                  </div>
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                    {agent.model}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-gray-900">{agent.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{agent.description}</p>
                
                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-500 mb-2">EXPERTISE</p>
                  <div className="flex flex-wrap gap-1">
                    {agent.expertise.slice(0, 4).map((exp, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 bg-gray-100 rounded">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center text-blue-600 font-medium text-sm">
                  <span>Start Learning →</span>
                </div>
              </Link>
            ))}
          </div>

          {filteredAgents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600 mb-4">No agents found matching your search</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
