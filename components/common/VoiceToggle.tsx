'use client';

import { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

export function VoiceToggle() {
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);

  const toggleVoice = () => {
    setIsVoiceEnabled(!isVoiceEnabled);
    // In production, this would enable/disable voice mode globally
    localStorage.setItem('voiceMode', String(!isVoiceEnabled));
  };

  return (
    <button
      onClick={toggleVoice}
      className={`p-2 rounded-lg transition-all ${
        isVoiceEnabled
          ? 'bg-blue-600 text-white shadow-lg'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      }`}
      aria-label={isVoiceEnabled ? 'Disable voice mode' : 'Enable voice mode'}
      title={isVoiceEnabled ? 'Voice mode enabled' : 'Voice mode disabled'}
    >
      {isVoiceEnabled ? <Mic size={20} /> : <MicOff size={20} />}
    </button>
  );
}
