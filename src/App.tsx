import React from 'react';
import { CyberGridBackground } from './components/CyberGridBackground';
import { LandingScreen } from './screens/LandingScreen';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-cyber-black text-slate-100 flex flex-col font-sans">
      <CyberGridBackground />
      <LandingScreen />
    </div>
  );
};

export default App;
