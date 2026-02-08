
import React, { useEffect, useState } from 'react';
import { OrchestratorService } from '../services/geminiService';
import { AgentTrace } from '../types';

const DebugView: React.FC = () => {
  const [traces, setTraces] = useState<AgentTrace[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTraces([...OrchestratorService.getTraces()]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold">Agent Execution Traces</h2>
          <p className="text-sm text-slate-400">Deep inspection of agent interactions and decision patterns</p>
        </div>
        <button 
           onClick={() => setTraces([])}
           className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-slate-800 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-all"
        >
          Clear Logs
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden font-mono text-sm">
        {traces.length === 0 ? (
          <div className="p-12 text-center text-slate-500 italic">
            No active traces found. Initiate a Scout Inquire to see agent activity.
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {traces.map((trace) => (
              <div key={trace.id + trace.agent} className="p-6 hover:bg-slate-800/20 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      trace.agent === 'Orchestrator' ? 'bg-indigo-500/20 text-indigo-400' :
                      trace.agent === 'Discovery' ? 'bg-blue-500/20 text-blue-400' :
                      trace.agent === 'Market Scout' ? 'bg-pink-500/20 text-pink-400' :
                      'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {trace.agent}
                    </span>
                    <span className="text-slate-600 text-[10px]">ID: {trace.id}</span>
                  </div>
                  <span className="text-slate-500 text-[10px]">{new Date(trace.timestamp).toLocaleString()}</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                      <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Input Context</div>
                      <pre className="bg-slate-950 p-3 rounded border border-slate-800 overflow-x-auto text-[11px] text-slate-300">
                        {typeof trace.input === 'string' ? trace.input : JSON.stringify(trace.input, null, 2)}
                      </pre>
                   </div>
                   <div>
                      <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Agent Output</div>
                      <pre className="bg-slate-950 p-3 rounded border border-slate-800 overflow-x-auto text-[11px] text-indigo-400/80">
                        {typeof trace.output === 'string' ? trace.output : JSON.stringify(trace.output, null, 2)}
                      </pre>
                   </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DebugView;
