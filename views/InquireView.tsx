
import React, { useState } from 'react';
import { InventoryAlert } from '../types';
import { OrchestratorService } from '../services/geminiService';

interface InquireViewProps {
  alerts: InventoryAlert[];
}

const InquireView: React.FC<InquireViewProps> = ({ alerts }) => {
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [agentResponse, setAgentResponse] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setIsProcessing(true);
    setAgentResponse(null);
    try {
      const { orchestratorConclusion } = await OrchestratorService.processRequest(prompt);
      setAgentResponse(orchestratorConclusion);
      setPrompt('');
    } catch (err) {
      console.error(err);
      setAgentResponse("Error communicating with the orchestrator.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* AI Search Bar */}
      <section className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">What do you need to know today?</h2>
        <p className="text-slate-400 mb-6 max-w-2xl mx-auto">
          Ask our Multi-Agent system to analyze stock, track market trends, or find new drug alternatives across all indexed sources.
        </p>
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto relative">
          <input
            type="text"
            className="w-full bg-slate-900/80 border border-slate-700 rounded-full px-8 py-4 text-lg focus:ring-2 focus:ring-indigo-500 outline-none pr-32"
            placeholder="e.g., 'Find alternatives for Lisinopril due to low stock and rising market costs'"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={isProcessing}
            className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 rounded-full font-bold transition-all disabled:opacity-50"
          >
            {isProcessing ? 'Thinking...' : 'Inquire'}
          </button>
        </form>

        {agentResponse && (
          <div className="mt-8 p-6 bg-slate-900 border border-indigo-500/30 rounded-xl text-left max-w-3xl mx-auto animate-in zoom-in-95 duration-300">
             <div className="flex items-center space-x-2 mb-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
               <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
               <span>Orchestrator Result</span>
             </div>
             <p className="text-slate-200 leading-relaxed">{agentResponse}</p>
          </div>
        )}
      </section>

      {/* Real-time Alert Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Active Scout Alerts</h3>
          <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">Real-time Stream</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alerts.map(alert => (
            <div key={alert.id} className={`bg-slate-900 border ${
              alert.severity === 'high' ? 'border-red-500/30' : 'border-slate-800'
            } rounded-xl p-5 hover:bg-slate-800/80 transition-all cursor-pointer group`}>
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg ${
                  alert.type === 'low_stock' ? 'bg-red-500/10 text-red-400' :
                  alert.type === 'market_shift' ? 'bg-amber-500/10 text-amber-400' :
                  'bg-blue-500/10 text-blue-400'
                }`}>
                  {alert.type === 'low_stock' ? '📉' : alert.type === 'market_shift' ? '📊' : '🆕'}
                </div>
                <span className="text-[10px] text-slate-500 font-mono">
                  {new Date(alert.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <h4 className="font-bold text-lg mb-2">{alert.title}</h4>
              <p className="text-sm text-slate-400 mb-4">{alert.message}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-wider">Investigate</button>
                <div className="flex space-x-2">
                  <div className="w-6 h-6 rounded-full bg-slate-700 text-[10px] flex items-center justify-center font-bold" title="Inventory Analyst Assigned">IA</div>
                  <div className="w-6 h-6 rounded-full bg-slate-700 text-[10px] flex items-center justify-center font-bold" title="Market Scout Monitoring">MS</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default InquireView;
