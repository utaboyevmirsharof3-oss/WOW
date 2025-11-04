'use client';

import { useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { BookOpen, Code, FlaskConical, Languages, Briefcase, Wrench } from 'lucide-react';
import Link from 'next/link';

export default function ExplorePage() {
  const learningPaths = [
    {
      title: 'Complete Computer Science',
      description: 'From basics to advanced algorithms, data structures, and system design',
      icon: Code,
      color: 'blue',
      modules: 45,
      duration: '6 months',
      level: 'All Levels',
      agents: ['Python Master', 'JavaScript Expert', 'Algorithm Coach'],
    },
    {
      title: 'Mathematics Mastery',
      description: 'Comprehensive math education from algebra to advanced calculus',
      icon: BookOpen,
      color: 'purple',
      modules: 38,
      duration: '5 months',
      level: 'All Levels',
      agents: ['Calculus Master', 'Linear Algebra Expert', 'Statistics Guru'],
    },
    {
      title: 'Science Foundation',
      description: 'Physics, Chemistry, Biology, and Environmental Science',
      icon: FlaskConical,
      color: 'green',
      modules: 52,
      duration: '7 months',
      level: 'Beginner to Advanced',
      agents: ['Physics Professor', 'Chemistry Expert', 'Biology Specialist'],
    },
    {
      title: 'Language Learning',
      description: 'Master multiple languages with AI-powered immersive learning',
      icon: Languages,
      color: 'orange',
      modules: 30,
      duration: '4 months',
      level: 'All Levels',
      agents: ['English Master', 'Spanish Coach', 'Mandarin Tutor'],
    },
    {
      title: 'Business & Entrepreneurship',
      description: 'Learn business strategy, finance, marketing, and startup skills',
      icon: Briefcase,
      color: 'pink',
      modules: 28,
      duration: '3 months',
      level: 'Beginner to Intermediate',
      agents: ['Business Strategy Consultant', 'Marketing Strategist', 'Entrepreneurship Mentor'],
    },
    {
      title: 'Engineering Fundamentals',
      description: 'Software, Mechanical, Electrical, and Civil Engineering',
      icon: Wrench,
      color: 'indigo',
      modules: 42,
      duration: '6 months',
      level: 'Intermediate to Advanced',
      agents: ['Software Architect', 'Mechanical Engineer', 'Electrical Specialist'],
    },
  ];

  const colorClasses: { [key: string]: { bg: string; text: string; border: string } } = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
    green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
    pink: { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-200' },
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200' },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Explore Learning Paths
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Structured learning journeys powered by AI agents, designed to take you from beginner to expert
            </p>
          </div>

          {/* Learning paths grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {learningPaths.map((path, index) => {
              const colors = colorClasses[path.color];
              const Icon = path.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 overflow-hidden"
                >
                  <div className={`${colors.bg} p-6`}>
                    <div className={`w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className={colors.text} size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">{path.title}</h3>
                    <p className="text-gray-600">{path.description}</p>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Modules</p>
                        <p className="font-semibold text-gray-900">{path.modules}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Duration</p>
                        <p className="font-semibold text-gray-900">{path.duration}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Level</p>
                        <p className="font-semibold text-gray-900 text-xs">{path.level}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-500 mb-2">AI AGENTS</p>
                      <div className="space-y-1">
                        {path.agents.map((agent, idx) => (
                          <div key={idx} className="text-sm text-gray-700 flex items-center">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                            {agent}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={`/learn/${path.title.toLowerCase().replace(/\s+/g, '-')}`}
                      className={`block w-full text-center py-3 rounded-lg font-semibold transition-all ${colors.bg} ${colors.text} hover:shadow-md`}
                    >
                      Start Learning
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Custom learning */}
          <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Create Your Own Learning Path</h2>
            <p className="text-xl mb-8 text-blue-100">
              Mix and match topics, choose your preferred AI agents, and learn at your own pace
            </p>
            <Link
              href="/create-path"
              className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
            >
              Build Custom Path
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
