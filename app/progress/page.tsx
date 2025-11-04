'use client';

import { useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { TrendingUp, Award, Target, Clock, BookOpen, Brain } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function ProgressPage() {
  const weeklyData = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3.0 },
    { day: 'Wed', hours: 1.5 },
    { day: 'Thu', hours: 4.0 },
    { day: 'Fri', hours: 2.0 },
    { day: 'Sat', hours: 3.5 },
    { day: 'Sun', hours: 2.5 },
  ];

  const categoryData = [
    { name: 'Mathematics', value: 35, color: '#3B82F6' },
    { name: 'Programming', value: 30, color: '#8B5CF6' },
    { name: 'Science', value: 20, color: '#10B981' },
    { name: 'Languages', value: 15, color: '#F59E0B' },
  ];

  const achievements = [
    { title: 'First Lesson', description: 'Completed your first learning session', icon: '🎯', earned: true },
    { title: 'Week Warrior', description: 'Learned for 7 consecutive days', icon: '🔥', earned: true },
    { title: 'Quiz Master', description: 'Scored 100% on a quiz', icon: '🏆', earned: true },
    { title: 'Night Owl', description: 'Completed a lesson after midnight', icon: '🦉', earned: false },
    { title: 'Speed Learner', description: 'Completed 10 lessons in one day', icon: '⚡', earned: false },
    { title: 'Polyglot', description: 'Learned in 5 different languages', icon: '🌍', earned: false },
  ];

  const recentSessions = [
    { agent: 'Calculus Master', topic: 'Derivatives', duration: '45 min', date: '2 hours ago' },
    { agent: 'Python Master', topic: 'Object-Oriented Programming', duration: '60 min', date: '1 day ago' },
    { agent: 'Physics Professor', topic: 'Newton\'s Laws', duration: '30 min', date: '2 days ago' },
    { agent: 'Spanish Coach', topic: 'Subjunctive Mood', duration: '40 min', date: '3 days ago' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Your Learning Progress
              </span>
            </h1>
            <p className="text-xl text-gray-600">
              Track your journey, celebrate achievements, and stay motivated
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <Clock className="text-blue-600" size={32} />
                <span className="text-sm text-green-600 font-semibold">+12% this week</span>
              </div>
              <div className="text-3xl font-bold mb-1">19.5 hrs</div>
              <div className="text-gray-600">Total Learning Time</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <BookOpen className="text-purple-600" size={32} />
                <span className="text-sm text-green-600 font-semibold">+8 this week</span>
              </div>
              <div className="text-3xl font-bold mb-1">127</div>
              <div className="text-gray-600">Lessons Completed</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <Brain className="text-green-600" size={32} />
                <span className="text-sm text-green-600 font-semibold">Excellent</span>
              </div>
              <div className="text-3xl font-bold mb-1">85%</div>
              <div className="text-gray-600">Average Score</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <Award className="text-orange-600" size={32} />
                <span className="text-sm text-blue-600 font-semibold">3 new</span>
              </div>
              <div className="text-3xl font-bold mb-1">24</div>
              <div className="text-gray-600">Achievements</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Weekly Activity */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <TrendingUp className="mr-2 text-blue-600" />
                Weekly Activity
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Bar dataKey="hours" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Learning Distribution */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Target className="mr-2 text-purple-600" />
                Learning Distribution
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${entry.value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Award className="mr-2 text-orange-600" />
              Achievements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-lg border-2 ${
                    achievement.earned
                      ? 'bg-gradient-to-br from-blue-50 to-purple-50 border-blue-300'
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <h3 className="font-bold mb-1">{achievement.title}</h3>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                  {achievement.earned && (
                    <div className="mt-2 text-xs text-green-600 font-semibold">✓ Earned</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recent Sessions */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Clock className="mr-2 text-blue-600" />
              Recent Learning Sessions
            </h2>
            <div className="space-y-4">
              {recentSessions.map((session, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <h3 className="font-semibold text-lg">{session.topic}</h3>
                    <p className="text-sm text-gray-600">with {session.agent}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-blue-600">{session.duration}</div>
                    <div className="text-sm text-gray-500">{session.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
