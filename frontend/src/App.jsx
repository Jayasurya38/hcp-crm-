import React from 'react';
import LogInteractionForm from './components/LogInteractionForm';
import ChatAssistant from './components/ChatAssistant';

function App() {
  return (
    <div className="min-h-screen bg-[#f3f4f6] p-6 font-sans">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Log HCP Interaction</h1>
        
        <div className="flex gap-6 items-start justify-center">
          {/* Main Form Area */}
          <div className="flex-1 max-w-[800px]">
            <LogInteractionForm />
          </div>

          {/* AI Chat Assistant Sidebar */}
          <div className="shrink-0">
            <ChatAssistant />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
