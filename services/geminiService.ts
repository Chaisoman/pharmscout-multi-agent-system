
import { GoogleGenAI, Type } from "@google/genai";
import { AgentTrace } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export class OrchestratorService {
  private static traces: AgentTrace[] = [];

  static async processRequest(prompt: string): Promise<{
    agentResults: any[];
    orchestratorConclusion: string;
  }> {
    const traceId = Math.random().toString(36).substr(2, 9);
    
    // Orchestrator Step
    const orchestratorResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the Orchestrator of a Multi-Agent Inventory Scout System for a pharmaceutical company.
      User request: "${prompt}"
      Decide which agents to call (Discovery, Market Scout, Inventory Analyst, Supplier Negotiator).
      Respond in JSON format.
      Schema: {
        reasoning: string,
        agentsToCall: string[],
        plan: string
      }`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reasoning: { type: Type.STRING },
            agentsToCall: { type: Type.ARRAY, items: { type: Type.STRING } },
            plan: { type: Type.STRING }
          }
        }
      }
    });

    const orchestratorData = JSON.parse(orchestratorResponse.text);
    this.logTrace(traceId, 'Orchestrator', prompt, orchestratorData);

    const agentResults = [];

    // Simulate calling selected agents
    for (const agentName of orchestratorData.agentsToCall) {
      const agentResult = await this.callAgent(agentName, prompt, traceId);
      agentResults.push({ agent: agentName, result: agentResult });
    }

    // Synthesis
    const synthesisResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User request: ${prompt}
      Agent Results: ${JSON.stringify(agentResults)}
      Provide a final concise response for the user dashboard.`,
    });

    return {
      agentResults,
      orchestratorConclusion: synthesisResponse.text || "Processed successfully."
    };
  }

  private static async callAgent(agent: string, prompt: string, traceId: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Act as the ${agent} agent. Respond to: ${prompt}. Be specific to pharmaceuticals.`,
    });
    const result = response.text || "Done.";
    this.logTrace(traceId, agent as any, prompt, result);
    return result;
  }

  private static logTrace(traceId: string, agent: AgentTrace['agent'], input: any, output: any) {
    this.traces.unshift({
      id: traceId,
      agent,
      action: 'Process',
      input,
      output,
      timestamp: new Date().toISOString()
    });
    // Keep only last 50
    if (this.traces.length > 50) this.traces.pop();
  }

  static getTraces() {
    return this.traces;
  }
}
