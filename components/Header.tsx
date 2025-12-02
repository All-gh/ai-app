import React from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo Section */}
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActiveTab('home')}>
          {/* Custom UNDO Logo Graphic */}
          <div className="flex items-center gap-2">
            <div className="grid grid-cols-2 gap-1">
              <div className="w-3 h-3 rounded-[2px] bg-[#8CC63F] group-hover:bg-[#7db336] transition-colors"></div>
              <div className="w-3 h-3 rounded-[2px] bg-[#8CC63F] group-hover:bg-[#7db336] transition-colors"></div>
              <div className="w-3 h-3 rounded-[2px] bg-[#8CC63F] group-hover:bg-[#7db336] transition-colors"></div>
              <div className="w-3 h-3 rounded-[2px] bg-[#8CC63F] group-hover:bg-[#7db336] transition-colors"></div>
            </div>
            <div className="flex flex-col -space-y-1 select-none">
              <span className="text-xl font-black text-[#2A2A35] leading-none tracking-wide">芸豆</span>
              <span className="text-[10px] font-bold text-[#2A2A35] tracking-[0.25em] pl-0.5">UNDO</span>
            </div>
          </div>
          
          {/* Divider */}
          <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
          
          {/* App Title */}
          <span className="text-sm sm:text-lg font-medium text-slate-500 hidden sm:block">
            AI 提示词大师
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === item.id
                  ? 'bg-[#2A2A35] text-[#8CC63F] shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-[#2A2A35]'
              }`}
            >
              <item.icon size={18} className={activeTab === item.id ? "text-[#8CC63F]" : ""} />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-[#2A2A35]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg absolute w-full">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-4 rounded-lg text-base font-bold ${
                  activeTab === item.id
                    ? 'bg-[#2A2A35] text-[#8CC63F]'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};