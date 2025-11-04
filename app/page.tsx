'use client';

import { useState } from 'react';
import { Hero } from '@/components/home/Hero';
import { Features } from '@/components/home/Features';
import { AgentShowcase } from '@/components/home/AgentShowcase';
import { Statistics } from '@/components/home/Statistics';
import { CallToAction } from '@/components/home/CallToAction';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Statistics />
        <AgentShowcase />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
