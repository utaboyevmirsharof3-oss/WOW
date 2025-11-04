'use client';

import { 
  BookOpen, 
  MessageSquare, 
  TrendingUp, 
  Award, 
  Zap, 
  Shield,
  Video,
  Headphones,
  BarChart3,
  Users,
  Globe2,
  Mic
} from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: MessageSquare,
      title: 'Interactive AI Conversations',
      description: 'Engage in natural conversations with specialized AI agents tailored to your learning needs',
      color: 'blue'
    },
    {
      icon: Mic,
      title: 'Voice-First Learning',
      description: 'Learn hands-free with advanced speech recognition and natural voice synthesis',
      color: 'purple'
    },
    {
      icon: Globe2,
      title: 'Multilingual Support',
      description: 'Learn in 30 languages including Uzbek, with perfect translation and localization',
      color: 'green'
    },
    {
      icon: BookOpen,
      title: 'Personalized Curriculum',
      description: 'AI-powered adaptive learning paths that adjust to your pace and style',
      color: 'orange'
    },
    {
      icon: Video,
      title: 'Multi-Format Content',
      description: 'Learn through text, video, presentations, and interactive demonstrations',
      color: 'pink'
    },
    {
      icon: TrendingUp,
      title: 'Progress Analytics',
      description: 'Real-time insights into your learning journey with detailed analytics',
      color: 'indigo'
    },
    {
      icon: Award,
      title: 'Achievement System',
      description: 'Earn badges, certificates, and recognition as you master new skills',
      color: 'yellow'
    },
    {
      icon: Users,
      title: 'Collaborative Learning',
      description: 'Connect with learners worldwide and learn together with AI facilitation',
      color: 'teal'
    },
    {
      icon: Zap,
      title: 'Instant Answers',
      description: 'Get immediate, accurate responses to any question from expert AI agents',
      color: 'red'
    },
    {
      icon: BarChart3,
      title: 'Learning Insights',
      description: 'Understand your strengths and areas for improvement with AI analysis',
      color: 'cyan'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data is secure and private. We never share your learning information',
      color: 'gray'
    },
    {
      icon: Headphones,
      title: '24/7 Availability',
      description: 'Learn anytime, anywhere. Your AI tutors never sleep',
      color: 'violet'
    }
  ];

  const colorClasses: { [key: string]: { bg: string; icon: string; border: string } } = {
    blue: { bg: 'bg-blue-50', icon: 'text-blue-600', border: 'border-blue-200' },
    purple: { bg: 'bg-purple-50', icon: 'text-purple-600', border: 'border-purple-200' },
    green: { bg: 'bg-green-50', icon: 'text-green-600', border: 'border-green-200' },
    orange: { bg: 'bg-orange-50', icon: 'text-orange-600', border: 'border-orange-200' },
    pink: { bg: 'bg-pink-50', icon: 'text-pink-600', border: 'border-pink-200' },
    indigo: { bg: 'bg-indigo-50', icon: 'text-indigo-600', border: 'border-indigo-200' },
    yellow: { bg: 'bg-yellow-50', icon: 'text-yellow-600', border: 'border-yellow-200' },
    teal: { bg: 'bg-teal-50', icon: 'text-teal-600', border: 'border-teal-200' },
    red: { bg: 'bg-red-50', icon: 'text-red-600', border: 'border-red-200' },
    cyan: { bg: 'bg-cyan-50', icon: 'text-cyan-600', border: 'border-cyan-200' },
    gray: { bg: 'bg-gray-50', icon: 'text-gray-600', border: 'border-gray-200' },
    violet: { bg: 'bg-violet-50', icon: 'text-violet-600', border: 'border-violet-200' },
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need for an exceptional learning experience, powered by cutting-edge AI technology
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colors = colorClasses[feature.color];
            const Icon = feature.icon;
            
            return (
              <div
                key={index}
                className="p-6 bg-white rounded-xl border-2 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                style={{ borderColor: `var(--${feature.color}-200)` }}
              >
                <div className={`w-14 h-14 ${colors.bg} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={colors.icon} size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
