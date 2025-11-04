'use client';

import { Users, BookOpen, Globe, Award } from 'lucide-react';

export function Statistics() {
  const stats = [
    {
      icon: Users,
      value: '300+',
      label: 'AI Expert Agents',
      description: 'Specialized tutors for every subject'
    },
    {
      icon: Globe,
      value: '30',
      label: 'Languages',
      description: 'Including Uzbek with 100% accuracy'
    },
    {
      icon: BookOpen,
      value: '1000+',
      label: 'Topics Covered',
      description: 'From basics to advanced concepts'
    },
    {
      icon: Award,
      value: '24/7',
      label: 'Always Available',
      description: 'Learn at your own pace, anytime'
    }
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center text-white">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                  <Icon size={32} />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-blue-100 text-sm">{stat.description}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
