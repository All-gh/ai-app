import React, { useState } from 'react';
import { Header } from './components/Header';
import { LessonModule } from './components/LessonModule';
import { Playground } from './components/Playground';
import { LESSONS } from './constants';
import { Sparkles, ArrowRight, BrainCircuit, MessageSquareText, Download, PlayCircle, Video } from 'lucide-react';
import { Button } from './components/Button';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [playgroundPrompt, setPlaygroundPrompt] = useState('');

  // When a user clicks "Try it" in a lesson, switch to playground and fill the prompt
  const handleTryPrompt = (prompt: string) => {
    setPlaygroundPrompt(prompt);
    setActiveTab('playground');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Function to generate and download course materials as Markdown
  const handleDownload = () => {
    const header = `# AI 提示词大师 - 课程讲义\n> 生成时间: ${new Date().toLocaleDateString()}\n\n---\n\n`;
    
    const content = LESSONS.map(lesson => {
      return `## ${lesson.title}\n\n` +
             `**难度**: ${lesson.difficulty}\n\n` +
             `> ${lesson.description}\n\n` +
             `### 1. 核心理论\n${lesson.content}\n\n` +
             `### 2. 关键要点\n${lesson.keyTakeaways.map(k => `- ${k}`).join('\n')}\n\n` +
             `### 3. 案例分析\n` +
             `**❌ 常见错误 (Bad Prompt)**:\n"${lesson.example.bad}"\n` +
             `_问题分析_: ${lesson.example.badExplanation}\n\n` +
             `**✅ 推荐写法 (Good Prompt)**:\n"${lesson.example.good}"\n` +
             `_优化解析_: ${lesson.example.goodExplanation}\n\n` +
             `---\n`;
    }).join('\n');

    const fullText = header + content + `\n\n© UNDO 芸豆 AI 培训`;
    
    const blob = new Blob([fullText], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'UNDO-AI-Training-Courseware.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="animate-fade-in space-y-20">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-[#2A2A35] text-white rounded-[2rem] shadow-2xl">
              {/* Abstract decorative circles */}
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#8CC63F] rounded-full opacity-10 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#8CC63F] rounded-full opacity-5 blur-3xl"></div>
              
              <div className="relative z-10 px-6 py-20 md:px-12 md:py-32 text-center max-w-5xl mx-auto">
                <div className="inline-block px-4 py-1.5 rounded-full border border-[#8CC63F]/30 bg-[#8CC63F]/10 text-[#8CC63F] text-sm font-semibold tracking-wider mb-8">
                  AI PROMPT MASTERCLASS
                </div>
                <h1 className="text-4xl md:text-7xl font-black tracking-tight mb-8 leading-tight">
                  <span className="text-[#8CC63F]">理解 AI</span>，掌握提问的艺术
                </h1>
                <p className="text-lg md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
                   AI 不只是工具，更是新的生产力。从<span className="text-white font-medium">BROKE 框架</span>学起，掌握 Prompt Engineering（提示词工程），让 AI 成为你的最强助手。
                </p>
                <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                  <Button 
                    size="lg" 
                    variant="primary"
                    onClick={() => setActiveTab('learn')}
                    className="min-w-[180px]"
                  >
                    开始学习课程
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="text-white border-white hover:bg-white hover:text-[#2A2A35]"
                    onClick={() => setActiveTab('playground')}
                  >
                    直接试用 Playground
                  </Button>
                  <Button 
                    size="lg"
                    variant="ghost" 
                    className="text-slate-300 hover:text-white hover:bg-white/10"
                    onClick={handleDownload}
                  >
                    <Download size={20} className="mr-2" />
                    下载课程讲义
                  </Button>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 px-2">
              <div className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-[#8CC63F] hover:shadow-md transition-all">
                <div className="w-14 h-14 bg-[#2A2A35] text-[#8CC63F] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BrainCircuit size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#2A2A35] mb-3">AI 认知觉醒</h3>
                <p className="text-slate-600 leading-relaxed">打破误区，深入理解生成式 AI 的“文字接龙”原理，区分生成与搜索的不同。</p>
              </div>
              <div className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-[#8CC63F] hover:shadow-md transition-all">
                <div className="w-14 h-14 bg-[#2A2A35] text-[#8CC63F] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <MessageSquareText size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#2A2A35] mb-3">BROKE 万能公式</h3>
                <p className="text-slate-600 leading-relaxed">掌握 Context (背景) + Role (角色) + Output (输出) 等核心要素，精准控制 AI 输出。</p>
              </div>
              <div className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-[#8CC63F] hover:shadow-md transition-all">
                <div className="w-14 h-14 bg-[#2A2A35] text-[#8CC63F] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#2A2A35] mb-3">实战演练</h3>
                <p className="text-slate-600 leading-relaxed">从邮件写作到 Excel 公式生成，通过真实案例对比，快速提升实战能力。</p>
              </div>
            </div>

             {/* AI Video Showcase Section */}
            <div className="text-center pb-10">
              <div className="inline-block px-4 py-1.5 rounded-full border border-[#8CC63F]/30 bg-[#8CC63F]/10 text-[#8CC63F] text-sm font-semibold tracking-wider mb-6">
                AI MULTIMODAL CAPABILITIES
              </div>
              <h2 className="text-3xl font-black text-[#2A2A35] mb-6">AI 视频生成能力展示</h2>
              <p className="text-slate-600 mb-10 max-w-2xl mx-auto text-lg">
                现在的 AI 不仅能写文案，还能生成极度逼真的视频。以下是 AI 生成的“进食”场景，展示了其对复杂物理交互的理解。
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {/* Video Card 1 */}
                <div className="bg-white rounded-2xl p-4 shadow-xl border border-slate-200 group hover:border-[#8CC63F] transition-all">
                  <div className="aspect-video bg-black rounded-xl relative overflow-hidden shadow-inner">
                    <video 
                      src="/ai-video-eating-1.mp4" 
                      className="w-full h-full object-cover rounded-lg"
                      controls
                      muted
                      loop
                      playsInline
                    >
                      您的浏览器不支持视频标签。
                    </video>
                  </div>
                  <div className="mt-5 text-left px-2 pb-2">
                    <div className="flex items-center gap-2 mb-2">
                      <Video size={18} className="text-[#8CC63F]" />
                      <h3 className="font-bold text-[#2A2A35] text-lg">物理交互模拟：进食馄饨</h3>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      观察筷子夹起馄饨时的物理形变，以及汤汁滴落的自然重力效果。AI 完美理解了软体物体（面皮）与刚体（筷子）的交互，画面极具张力。
                    </p>
                  </div>
                </div>

                {/* Video Card 2 */}
                <div className="bg-white rounded-2xl p-4 shadow-xl border border-slate-200 group hover:border-[#8CC63F] transition-all">
                  <div className="aspect-video bg-black rounded-xl relative overflow-hidden shadow-inner">
                     <video 
                      src="/ai-video-eating-2.mp4" 
                      className="w-full h-full object-cover rounded-lg"
                      controls
                      muted
                      loop
                      playsInline
                    >
                      您的浏览器不支持视频标签。
                    </video>
                  </div>
                  <div className="mt-5 text-left px-2 pb-2">
                    <div className="flex items-center gap-2 mb-2">
                      <Video size={18} className="text-[#8CC63F]" />
                      <h3 className="font-bold text-[#2A2A35] text-lg">面部微表情与吞咽细节</h3>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      注意人物在进食时的面部肌肉牵动、眼神变化以及吞咽时的喉结运动。AI 不仅生成了动作，还生成了符合人类生理特征的微表情，几乎以假乱真。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'learn':
        return (
          <div className="grid lg:grid-cols-12 gap-8 animate-fade-in">
            {/* Sidebar Navigation (Desktop) */}
            <div className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28 space-y-2">
                <Button 
                  onClick={handleDownload} 
                  variant="outline" 
                  className="w-full mb-6 border-[#8CC63F] text-[#2A2A35] hover:bg-[#8CC63F] hover:text-[#2A2A35]"
                >
                  <Download size={16} className="mr-2" />
                  下载完整讲义
                </Button>

                <h3 className="text-xs font-black text-[#8CC63F] uppercase tracking-widest mb-4 px-3">课程目录</h3>
                {LESSONS.map((lesson) => (
                  <a
                    key={lesson.id}
                    href={`#${lesson.id}`}
                    className="block px-4 py-3 text-sm font-bold text-slate-500 hover:text-[#2A2A35] hover:bg-[#8CC63F]/10 hover:border-l-4 hover:border-[#8CC63F] rounded-r-md transition-all border-l-4 border-transparent"
                  >
                    {lesson.title}
                  </a>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-9">
              <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-black text-[#2A2A35] mb-4">核心课程</h2>
                  <div className="h-1 w-20 bg-[#8CC63F]"></div>
                  <p className="text-slate-600 mt-4 text-lg">按照顺序学习，从原理认知到高级技巧，全面掌握 AI 使用方法。</p>
                </div>
                <Button onClick={handleDownload} variant="outline" className="md:hidden">
                  <Download size={16} className="mr-2" />
                  下载讲义
                </Button>
              </div>
              
              {LESSONS.map((lesson) => (
                <LessonModule 
                  key={lesson.id} 
                  lesson={lesson} 
                  onTryIt={handleTryPrompt}
                />
              ))}

              <div className="bg-[#2A2A35] text-white rounded-3xl p-10 text-center mt-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#8CC63F] rounded-full opacity-10 blur-3xl -mr-16 -mt-16"></div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 relative z-10">准备好实战了吗？</h3>
                <p className="text-slate-300 mb-8 max-w-xl mx-auto relative z-10">理论结合实践是最好的学习方式，去演练场试试刚才学到的技巧。</p>
                <Button 
                  size="lg" 
                  variant="primary"
                  onClick={() => setActiveTab('playground')}
                  className="relative z-10"
                >
                  进入演练场 <ArrowRight className="ml-2" />
                </Button>
              </div>
            </div>
          </div>
        );

      case 'playground':
        return (
          <div className="max-w-5xl mx-auto animate-fade-in h-[calc(100vh-140px)]">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-black text-[#2A2A35]">AI 演练场</h2>
              <div className="h-1 w-16 bg-[#8CC63F] mx-auto mt-4 mb-4"></div>
              <p className="text-slate-600">在这里自由测试你的提示词，观察 AI 的反应。</p>
            </div>
            <Playground initialPrompt={playgroundPrompt} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-slate-200 py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-4 opacity-50 grayscale hover:grayscale-0 transition-all">
             <div className="grid grid-cols-2 gap-0.5">
              <div className="w-2 h-2 rounded-[1px] bg-[#8CC63F]"></div>
              <div className="w-2 h-2 rounded-[1px] bg-[#8CC63F]"></div>
              <div className="w-2 h-2 rounded-[1px] bg-[#8CC63F]"></div>
              <div className="w-2 h-2 rounded-[1px] bg-[#8CC63F]"></div>
            </div>
            <span className="font-bold text-[#2A2A35]">UNDO 芸豆</span>
          </div>
          <p className="text-slate-400 text-sm">© 2024 AI 提示词大师. Built with React, Tailwind & Gemini API.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;