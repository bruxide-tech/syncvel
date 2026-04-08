
import React, { useState } from 'react';

interface DesignSystemPageProps {
  onBack: () => void;
}

const DesignSystemPage: React.FC<DesignSystemPageProps> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState<'tokens' | 'components' | 'figma'>('tokens');
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [selectedScreen, setSelectedScreen] = useState<'feed' | 'chat' | 'profile' | 'login'>('feed');

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 2000);
  };

  const generateFigmaPrompt = () => {
    const prompt = `
🚀 FIGMA ARCHITECT PROMPT - SCREEN: ${selectedScreen.toUpperCase()}
Convert this code into a pixel-perfect Figma design. 

AESTHETIC SPEC:
- Brand: Syncvel (Calm, Minimalist, Premium)
- Radius: 32px (Cards), 20px (Buttons)
- Gradient: Linear from #1E7EC8 to #16BFB3
- Spacing: 8px Grid Base

REQUIRED FIGMA FEATURES:
- Use Auto Layout for all components.
- Group elements into logical frames.
- Apply #1FA4B8 for primary accent actions.

SOURCE CODE:
// [INJECTING ${selectedScreen} CODE...]
// Refer to the attached index.tsx and App.tsx for core styling logic.
    `;
    copyToClipboard(prompt, 'Figma Prompt');
  };

  const TokenRow = ({ label, value, code }: { label: string; value: string; code: string }) => (
    <div 
      className="flex items-center justify-between py-3 border-b border-gray-50 group cursor-pointer"
      onClick={() => copyToClipboard(code, code)}
    >
      <div className="flex flex-col">
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</span>
        <span className="text-sm font-bold text-gray-900 mt-0.5">{value}</span>
      </div>
      <div className="flex items-center space-x-3">
        <code className="text-[10px] font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded-md">{code}</code>
        <svg className={`w-4 h-4 transition-all ${copiedLabel === code ? 'text-[#16BFB3] scale-110' : 'text-gray-200 group-hover:text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-white animate-in fade-in duration-500">
      {/* Figma-Style Header */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-gray-900 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>
          <div>
            <h2 className="text-lg font-black text-gray-900 tracking-tight leading-none uppercase">Handoff Studio</h2>
            <p className="text-[10px] text-[#1E7EC8] font-bold uppercase tracking-widest mt-1">Design Ops v1.2</p>
          </div>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-2xl">
          {(['tokens', 'components', 'figma'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeCategory === cat ? 'bg-white shadow-sm text-[#1E7EC8]' : 'text-gray-400'
              }`}
            >
              {cat === 'figma' ? 'Prompt Lab' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 p-6 pb-32 max-w-2xl mx-auto w-full space-y-12">
        
        {activeCategory === 'figma' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
            {/* PROMPT GENERATOR SECTION */}
            <section className="bg-gradient-to-br from-gray-900 to-black rounded-[44px] p-8 text-white shadow-2xl relative overflow-hidden border border-white/5">
               <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-tr from-[#1E7EC8] to-[#16BFB3] rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                      </div>
                      <h3 className="text-xl font-bold">Figma Prompt Lab</h3>
                    </div>
                    <div className="px-3 py-1 bg-white/10 rounded-full text-[8px] font-black uppercase tracking-[0.2em] text-[#16BFB3]">Engine v2.0</div>
                  </div>

                  <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                    Generate specialized prompts to turn your code into Figma layers using AI. 
                    Select the target screen below.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                     {(['feed', 'chat', 'profile', 'login'] as const).map(screen => (
                        <button 
                           key={screen}
                           onClick={() => setSelectedScreen(screen)}
                           className={`py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                              selectedScreen === screen ? 'bg-white text-gray-900 border-white' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                           }`}
                        >
                           {screen}
                        </button>
                     ))}
                  </div>

                  <div className="space-y-4">
                    <button 
                      onClick={generateFigmaPrompt}
                      className="w-full py-4 bg-white text-gray-900 rounded-2xl font-black text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                      <span>{copiedLabel === 'Figma Prompt' ? 'Prompt Ready!' : 'Generate Figma Prompt'}</span>
                    </button>
                    
                    <button 
                      onClick={() => copyToClipboard(JSON.stringify({ primary: '#1E7EC8', accent: '#1FA4B8', radius: '32px' }), 'Tokens')}
                      className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-sm text-gray-400 hover:text-white transition-all flex items-center justify-center space-x-3"
                    >
                      <span>{copiedLabel === 'Tokens' ? 'JSON Copied!' : 'Copy Design Tokens (JSON)'}</span>
                    </button>
                  </div>
               </div>
               <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-[#1E7EC8]/10 rounded-full blur-3xl" />
            </section>

            <section className="space-y-6">
               <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.25em]">Workflow Checklist</h3>
               <div className="space-y-4">
                  {[
                    { step: '01', title: 'Select the screen', desc: 'Pick the UI view you want to design in Figma.' },
                    { step: '02', title: 'Copy the prompt', desc: 'This includes the code context and design tokens.' },
                    { step: '03', title: 'Paste into Figma AI', desc: 'Use Gemini or specialized plugins like "Builder.io".' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start space-x-4 p-6 rounded-[32px] border border-gray-50">
                       <span className="text-xs font-black text-[#1E7EC8] pt-1">{item.step}</span>
                       <div>
                          <p className="text-sm font-bold text-gray-900">{item.title}</p>
                          <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </section>
          </div>
        )}

        {activeCategory === 'tokens' && (
          <div className="space-y-16 animate-in slide-in-from-bottom-4 duration-500">
            <section>
              <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.25em] mb-8">01 Color Palette</h3>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="h-32 w-full rounded-[32px] bg-gradient-to-tr from-[#1E7EC8] via-[#1FA4B8] to-[#16BFB3] shadow-lg flex items-end p-6">
                    <span className="text-white text-xs font-black uppercase tracking-widest">Master Brand</span>
                  </div>
                  <TokenRow label="Primary Blue" value="Sync Blue" code="#1E7EC8" />
                  <TokenRow label="Primary Aqua" value="Sync Aqua" code="#1FA4B8" />
                  <TokenRow label="Primary Teal" value="Sync Teal" code="#16BFB3" />
                </div>
                <div className="space-y-4">
                  <div className="h-32 w-full rounded-[32px] bg-gray-50 border border-gray-100 flex items-end p-6">
                    <span className="text-gray-400 text-xs font-black uppercase tracking-widest">Interface Neutrals</span>
                  </div>
                  <TokenRow label="Canvas" value="Off-White" code="#F9FAFB" />
                  <TokenRow label="Surface" value="Pure White" code="#FFFFFF" />
                  <TokenRow label="Border" value="Light Gray" code="#F3F4F6" />
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.25em] mb-8">02 Typography Scale</h3>
              <div className="bg-gray-50 rounded-[40px] p-8 border border-gray-100 space-y-10">
                <div className="group">
                  <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-2">Display / 32px / Bold</p>
                  <p className="text-3xl font-black text-gray-900 tracking-tight">Syncvel Moments</p>
                </div>
                <div className="group">
                  <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-2">Body / 16px / Medium</p>
                  <p className="text-base font-medium text-gray-700 leading-relaxed">
                    Designed for maximum readability on small screens. Inter provides a neutral but modern voice.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeCategory === 'components' && (
          <div className="space-y-16 animate-in slide-in-from-bottom-4 duration-500">
             <section>
              <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.25em] mb-8">Interactive Playground</h3>
              <div className="p-10 bg-gray-50 rounded-[40px] border border-gray-100 flex flex-wrap items-center gap-10 justify-center">
                <div className="text-center">
                  <button className="px-8 py-3.5 rounded-[20px] bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] text-white font-black text-sm shadow-lg hover:brightness-105 active:scale-95 transition-all">
                    Primary Action
                  </button>
                  <p className="text-[9px] font-bold text-gray-400 mt-4 uppercase">Primary</p>
                </div>
                <div className="text-center">
                  <button className="px-8 py-3.5 rounded-[20px] bg-white border border-gray-100 text-gray-700 font-black text-sm shadow-sm hover:bg-gray-50 active:scale-95 transition-all">
                    Secondary
                  </button>
                  <p className="text-[9px] font-bold text-gray-400 mt-4 uppercase">Secondary</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Footer info */}
        <div className="pt-20 border-t border-gray-50 flex flex-col items-center">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">End of Specifications</p>
        </div>

        <div className="h-24" />
      </div>
    </div>
  );
};

export default DesignSystemPage;
