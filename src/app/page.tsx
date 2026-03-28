'use client'; import { useState } from 'react';
const USE_CASES = ['Collaborative design review', 'Surgical assistance', 'Industrial maintenance', 'Remote assistance', 'Data visualization', 'Education & training', 'Gaming', 'Navigation & wayfinding'];
const INPUT_METHODS = ['Eye tracking + hand gestures', 'Controller-based', 'Voice-only', 'Mixed (gesture + voice + eye)', 'Brain-computer interface (BCI)'];
const OUTPUT_TYPES = ['Mixed reality overlay', 'Dedicated spatial display', 'Floating 2D panels', '3D volumetric projection', 'Ambient environmental'];
const INTERACTION_STYLES = ['Minimal & context-aware', 'Feature-rich toolbar', 'Voice-first', 'Gesture-first', 'AI-guided suggestions'];
const ENVIRONMENTS = ['Open office', 'Surgical theater', 'Factory floor', 'Home environment', 'Outdoor/field', 'Vehicle cockpit'];
export default function SpatialComputingPage() {
  const [useCase, setUseCase] = useState(USE_CASES[0]); const [inputMethod, setInputMethod] = useState(INPUT_METHODS[0]); const [outputType, setOutputType] = useState(OUTPUT_TYPES[0]);
  const [interactionStyle, setInteractionStyle] = useState(INTERACTION_STYLES[0]); const [environment, setEnvironment] = useState(ENVIRONMENTS[0]);
  const [result, setResult] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const generate = async () => { setLoading(true); setError(''); setResult(''); try { const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ useCase, inputMethod, outputType, interactionStyle, environment }) }); const data = await res.json(); if (!res.ok) throw new Error(data.error); setResult(data.result); } catch (e: any) { setError(e.message); } finally { setLoading(false); } };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white font-sans"><div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">🖥️ AI Spatial Computing Interface</h1><p className="text-gray-400 mb-8">Design spatial computing interfaces for AR/VR/MR headsets</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {[{ label: 'Use Case', value: useCase, setter: setUseCase, options: USE_CASES }, { label: 'Input Method', value: inputMethod, setter: setInputMethod, options: INPUT_METHODS }, { label: 'Output Type', value: outputType, setter: setOutputType, options: OUTPUT_TYPES }, { label: 'Interaction Style', value: interactionStyle, setter: setInteractionStyle, options: INTERACTION_STYLES }, { label: 'Environment', value: environment, setter: setEnvironment, options: ENVIRONMENTS }].map(({ label, value, setter, options }) => (<div key={label}><label className="block text-sm text-gray-300 mb-2 font-medium">{label}</label><select value={value} onChange={e => setter(e.target.value)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">{options.map(o => <option key={o}>{o}</option>)}</select></div>))}
      </div>
      <button onClick={generate} disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-semibold py-4 rounded-xl transition-all mb-8">{loading ? '🖼️ Designing Interface...' : '✨ Design Spatial Interface'}</button>
      {error && <div className="bg-red-900/40 border border-red-500/50 rounded-xl p-4 text-red-300 mb-6">{error}</div>}
      {result && <div className="bg-[#111827] border border-purple-500/30 rounded-2xl p-8"><pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-300">{result}</pre></div>}
    </div></div>
  );
}
