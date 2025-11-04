'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CallToAction() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-12 shadow-2xl">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Sparkles className="text-white" size={20} />
            <span className="text-white font-medium">Start Your Learning Journey Today</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Learning?
          </h2>
          
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of learners using AI-powered education. Get instant access to 300+ expert AI agents in 30 languages.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/explore"
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transform hover:scale-105 transition-all"
            >
              <span>Get Started Free</span>
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/demo"
              className="px-8 py-4 bg-transparent text-white rounded-lg font-semibold border-2 border-white hover:bg-white/10 transition-all"
            >
              Watch Demo
            </Link>
          </div>

          <p className="text-blue-100 text-sm mt-6">
            No credit card required • Free forever • Cancel anytime
          </p>
        </div>
      </div>
    </div>
  );
}
