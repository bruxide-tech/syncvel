
import React from 'react';
import { AppView } from '../App';
import Toggle from '../components/Toggle';

interface SettingsPageProps {
  isPrivateMode: boolean;
  onTogglePrivateMode: () => void;
  onNavigate: (view: AppView) => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ isPrivateMode, onTogglePrivateMode, onNavigate }) => {
  const sections = [
    {
      title: 'App Experience',
      items: [
        { 
          label: 'Private Mode', 
          description: 'Reduce visual saturation for a calmer focus.',
          type: 'toggle',
          value: isPrivateMode,
          onChange: onTogglePrivateMode
        },
        { label: 'Notifications', description: 'Manage push and email alerts.', type: 'link' },
      ]
    },
    {
      title: 'Resources',
      items: [
        { 
          label: 'Design System & Handoff', 
          description: 'View color tokens, typography, and UI blueprints.',
          type: 'link',
          onClick: () => onNavigate('design-system')
        },
        { label: 'Documentation', type: 'link' },
      ]
    },
    {
      title: 'Privacy & Security',
      items: [
        { label: 'Blocked Accounts', type: 'link' },
        { label: 'Two-Factor Auth', type: 'link' },
      ]
    }
  ];

  return (
    <div className="p-6">
      <div className="space-y-8">
        {sections.map((section, idx) => (
          <div key={idx}>
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-1">{section.title}</h3>
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-50">
              {section.items.map((item, i) => (
                <div 
                  key={i} 
                  className={`flex items-center justify-between p-5 transition-colors cursor-pointer hover:bg-gray-50 ${i !== section.items.length - 1 ? 'border-b border-gray-50' : ''}`}
                  onClick={() => item.type === 'link' && item.onClick?.()}
                >
                  <div className="flex-1 pr-4">
                    <p className="text-sm font-bold text-gray-900">{item.label}</p>
                    {item.description && <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.description}</p>}
                  </div>
                  
                  {item.type === 'toggle' ? (
                    <Toggle 
                      enabled={item.value!} 
                      onToggle={() => item.onChange?.()} 
                      activeColor="bg-[#16BFB3]"
                    />
                  ) : (
                    <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-[10px] text-gray-300 font-bold tracking-widest uppercase">Syncvel v1.0.4 Premium</p>
      </div>

      {/* Bottom Spacer for Scroll Clearance */}
      <div className="h-24" />
    </div>
  );
};

export default SettingsPage;
