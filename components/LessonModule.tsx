import React from 'react';
import { Lesson, Difficulty } from '../types';
import { CheckCircle2, XCircle, ArrowRight, Lightbulb } from 'lucide-react';
import { Button } from './Button';

interface LessonModuleProps {
  lesson: Lesson;
  onTryIt: (prompt: string) => void;
}

export const LessonModule: React.FC<LessonModuleProps> = ({ lesson, onTryIt }) => {
  const difficultyColors = {
    [Difficulty.Beginner]: 'bg-slate-100 text-slate-600',
    [Difficulty.Intermediate]: 'bg-[#8CC63F]/20 text-[#5a8027]',
    [Difficulty.Advanced]: 'bg-[#2A2A35] text-white',
  };

  return (
    <div className="bg-white rounded-[1.5rem] shadow-sm border border-slate-200 overflow-hidden mb-12 scroll-mt-32" id={lesson.id}>
      <div className="p-8 md:p-10">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${difficultyColors[lesson.difficulty]}`}>
              {lesson.difficulty}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-[#2A2A35]">{lesson.title}</h2>
          <p className="text-slate-600 text-lg leading-relaxed border-l-4 border-[#8CC63F] pl-4">{lesson.description}</p>
        </div>

        {/* Content */}
        <div className="prose prose-slate prose-lg max-w-none mb-10 text-slate-700">
          <div className="whitespace-pre-wrap font-sans">{lesson.content}</div>
        </div>

        {/* Key Takeaways */}
        <div className="bg-[#f7fee7] rounded-2xl p-8 mb-10 border border-[#8CC63F]/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Lightbulb size={120} className="text-[#8CC63F]" />
          </div>
          <h4 className="flex items-center gap-3 font-bold text-[#2A2A35] mb-6 relative z-10 text-lg">
            <div className="p-2 bg-[#8CC63F] rounded-lg text-[#2A2A35]">
              <Lightbulb size={20} />
            </div>
            核心要点
          </h4>
          <ul className="space-y-3 relative z-10">
            {lesson.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[#2A2A35]">
                <CheckCircle2 size={20} className="mt-0.5 text-[#8CC63F] fill-[#2A2A35]/10 shrink-0" />
                <span className="font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Comparison Example */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Bad Example */}
          <div className="rounded-2xl border-2 border-slate-100 bg-slate-50 p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-4 text-slate-400 font-bold border-b-2 border-slate-200 pb-3 uppercase tracking-wider text-sm">
              <XCircle size={20} />
              <span>Bad Prompt</span>
            </div>
            <div className="bg-white rounded-xl p-4 text-slate-600 border border-slate-200 mb-4 font-mono text-sm shadow-sm">
              "{lesson.example.bad}"
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              <span className="font-bold text-slate-700">问题所在：</span>{lesson.example.badExplanation}
            </p>
          </div>

          {/* Good Example */}
          <div className="rounded-2xl border-2 border-[#8CC63F] bg-white p-6 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
            <div className="absolute -top-3 left-6 bg-[#8CC63F] text-[#2A2A35] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              Recommended
            </div>
            <div className="flex items-center gap-2 mb-4 text-[#8CC63F] font-bold border-b-2 border-[#8CC63F]/20 pb-3 uppercase tracking-wider text-sm mt-2">
              <CheckCircle2 size={20} />
              <span>Good Prompt</span>
            </div>
            <div className="bg-[#f7fee7] rounded-xl p-4 text-[#2A2A35] border border-[#8CC63F]/30 mb-4 font-mono text-sm whitespace-pre-wrap">
              "{lesson.example.good}"
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
              <span className="font-bold text-[#2A2A35]">优秀之处：</span>{lesson.example.goodExplanation}
            </p>
            <Button 
              size="md" 
              variant="primary"
              className="w-full justify-between group"
              onClick={() => onTryIt(lesson.example.good)}
            >
              <span>立即试用此提示词</span> 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};