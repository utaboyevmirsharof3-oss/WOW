'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles, Globe, Brain } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-8 animate-fade-in">
            <Sparkles size={16} />
            <span className="text-sm font-medium">300+ AI Expert Agents • 30 Languages • Voice Enabled</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Learn Anything
            </span>
            <br />
            <span className="text-gray-900">With AI Super Agents</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Revolutionary AI-powered learning platform with 300+ specialized expert agents, 
            full voice interaction, and support for 30 languages including Uzbek.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link
              href="/explore"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold flex items-center space-x-2 hover:shadow-lg transform hover:scale-105 transition-all"
            >
              <span>Start Learning Free</span>
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/agents"
              className="px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold border-2 border-gray-300 hover:border-blue-500 transition-all"
            >
              Explore AI Agents
            </Link>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="text-blue-600" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">300+ Expert Agents</h3>
              <p className="text-gray-600 text-sm">
                Specialized AI tutors for every subject from math to programming
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Globe className="text-purple-600" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">30 Languages</h3>
              <p className="text-gray-600 text-sm">
                Learn in your native language with 100% accuracy and quality
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="text-pink-600" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Voice Enabled</h3>
              <p className="text-gray-600 text-sm">
                Learn naturally with full voice interaction and conversation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 -z-10">
        <div className="w-full h-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 opacity-50"></div>
      </div>
    </div>
  );
}
