import React from 'react';
import { 
  Sparkles, Feather, Briefcase, BookOpen, LayoutGrid, Star,
  ArrowRight, Play, MessageSquare, Gift, PenTool
} from 'lucide-react';

export default function Guide({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="min-h-screen bg-[#Fdfcf8] text-[#2D2D2D] selection:bg-[#D4AF37] selection:text-white relative overflow-x-hidden">
      
      {/* Background Texture */}
      <div className="fixed inset-0 opacity-[0.04] pointer-events-none z-0" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>

      {/* --- Navigation Bar (Icon Only) --- */}
      <nav className="relative z-20 flex justify-center md:justify-start px-8 py-8">
        <div className="flex items-center gap-2 opacity-80">
          <Feather size={24} className="text-[#8B5E3C]" />
        </div>
      </nav>

      {/* --- Content Container --- */}
      <main className="relative z-10 max-w-3xl mx-auto px-8 pb-32">
        
        {/* --- Header --- */}
        <header className="text-center py-16 md:py-24 border-b border-[#E5E0D6] mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <p className="font-body text-[#8B5E3C] text-xs tracking-[0.3em] mb-6 font-bold uppercase">
            Curated Guide for Chieh Yi
          </p>
          <h1 className="font-heading text-5xl md:text-7xl text-[#1C1C1E] mb-8 leading-tight">
            The Art of <br/> <span className="italic text-[#8B5E3C]">Prompting</span>.
          </h1>
          <p className="font-body text-[#6E6E73] text-lg leading-relaxed max-w-xl mx-auto font-light">
            結構帶來自由。<br/>
            將繁雜的思緒拆解為優雅的積木，讓 AI 成為妳最靈犀相通的夥伴。
          </p>
        </header>

        {/* --- Vertical Stack Layout --- */}
        <div className="flex flex-col space-y-24">
          
          {/* --- Section 1: Philosophy --- */}
          <section className="group">
            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-heading text-5xl text-[#E5E0D6] group-hover:text-[#8B5E3C]/20 transition-colors duration-500">01</span>
              <div className="flex flex-col">
                <h2 className="font-heading text-3xl text-[#2D2D2D]">The Philosophy</h2>
                <span className="text-sm font-body text-[#8B5E3C] tracking-widest italic mt-1">核心思考</span>
              </div>
            </div>
            
            <div className="space-y-8 font-heading text-[#1C1C1E] text-xl leading-loose tracking-wide pl-4 md:pl-16 border-l border-[#E5E0D6]">
              <p className="relative">
                <span className="text-6xl absolute -top-4 -left-8 text-[#E5E0D6] -z-10">“</span>
                面對 AI，我們不需要懂程式碼，只需要懂得 <span className="border-b-2 border-[#8B5E3C]/30 pb-0.5 hover:border-[#8B5E3C] transition-colors cursor-default">定義</span>。
              </p>
              <p className="text-[16px] text-[#4A4A4A] leading-loose font-body">
                就像設計服裝需要版型，下指令也需要架構。<br/><br/>
                <strong className="font-heading text-[#2D2D2D] font-medium">Prompt Assistant</strong> 的設計初衷，就是幫妳把腦中的直覺，轉化為 AI 能精準執行的 <span className="italic text-[#8B5E3C] font-heading">Masterpiece</span>。
              </p>
              
              <div className="pt-8 flex items-center gap-3 opacity-60">
                <Sparkles className="text-[#8B5E3C]" strokeWidth={1} size={20} />
                <span className="font-heading italic text-sm text-[#6E6E73]">Less noise, more signal.</span>
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="w-full h-px bg-[#E5E0D6]"></div>

          {/* --- Section 2: Anatomy --- */}
          <section className="group">
             <div className="flex items-baseline gap-4 mb-12">
              <span className="font-heading text-5xl text-[#E5E0D6] group-hover:text-[#8B5E3C]/20 transition-colors duration-500">02</span>
              <div className="flex flex-col">
                <h2 className="font-heading text-3xl text-[#2D2D2D]">The Anatomy</h2>
                <span className="text-sm font-body text-[#8B5E3C] tracking-widest italic mt-1">四大支柱</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 pl-4 md:pl-4">
              <FeatureBlock 
                icon={<Briefcase size={20}/>} 
                title="Role (角色)" 
                desc="賦予 AI 一個職稱。它是嚴謹的數據師，還是感性的文案手？想像妳在面試誰？"
              />
              <FeatureBlock 
                icon={<BookOpen size={20}/>} 
                title="Context (背景)" 
                desc="提供脈絡與素材。這是最關鍵的燃料，避免 AI 憑空臆測。"
              />
              <FeatureBlock 
                icon={<Star size={20}/>} 
                title="Task (任務)" 
                desc="明確的行動指令。妳希望它具體完成什麼工作？"
              />
              <FeatureBlock 
                icon={<LayoutGrid size={20}/>} 
                title="Format (格式)" 
                desc="指定產出的樣貌。是表格、程式碼，還是一封正式信件？"
              />
            </div>
          </section>

          {/* Divider */}
          <div className="w-full h-px bg-[#E5E0D6]"></div>

          {/* --- Section 3: Workflow --- */}
          <section className="group">
             <div className="flex items-baseline gap-4 mb-12">
              <span className="font-heading text-5xl text-[#E5E0D6] group-hover:text-[#8B5E3C]/20 transition-colors duration-500">03</span>
              <div className="flex flex-col">
                <h2 className="font-heading text-3xl text-[#2D2D2D]">The Workflow</h2>
                <span className="text-sm font-body text-[#8B5E3C] tracking-widest italic mt-1">使用旅程</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
               <WorkflowCard num="01" title="Optimize" desc="填寫空白，點擊 Auto-Optimize 自動補全。" icon={<PenTool size={20}/>} />
               <WorkflowCard num="02" title="Simulate" desc="點擊 Run 預覽 AI 的思考邏輯與成果。" icon={<Play size={20}/>} />
               <WorkflowCard num="03" title="Chat" desc="不滿意？直接對話追問：「再短一點」。" icon={<MessageSquare size={20}/>} />
               <WorkflowCard num="04" title="Reward" desc="完成任務，領取妳的每日靈感。" icon={<Gift size={20}/>} />
            </div>

            {/* --- Call to Action --- */}
            <div className="flex justify-center pt-8">
               <button 
                 onClick={onEnter}
                 className="group relative inline-flex items-center justify-center gap-4 px-12 py-6 bg-[#1C1C1E] text-[#F9F8F6] overflow-hidden rounded-lg shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
               >
                 <div className="flex flex-col items-center z-10">
                   <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#8E8E93] mb-1 group-hover:text-white/80 transition-colors">Ready?</span>
                   <span className="font-heading text-2xl italic tracking-wide">Enter App</span>
                 </div>
                 <div className="absolute right-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-4 transition-all duration-500">
                    <ArrowRight className="text-[#8B5E3C]" size={24} />
                 </div>
               </button>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-[#A1A1A6] text-[10px] uppercase tracking-widest font-body border-t border-[#E5E0D6]">
        Crafted with <span className="text-[#8B5E3C]">♥</span> for Chieh Yi
      </footer>
    </div>
  );
}

function FeatureBlock({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex gap-5 items-start group/item">
      <div className="w-12 h-12 rounded-full bg-white border border-[#E5E0D6] flex items-center justify-center text-[#2D2D2D] shrink-0 group-hover/item:border-[#8B5E3C] group-hover/item:text-[#8B5E3C] transition-all duration-300 shadow-sm">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-heading text-[#2D2D2D] mb-2 group-hover/item:text-[#8B5E3C] transition-colors">{title}</h3>
        <p className="text-sm text-[#6E6E73] leading-relaxed font-body">{desc}</p>
      </div>
    </div>
  );
}

function WorkflowCard({ num, title, desc, icon }: { num: string, title: string, desc: string, icon: React.ReactNode }) {
  return (
    <div className="p-8 border border-[#E5E0D6] bg-white hover:border-[#8B5E3C]/40 hover:shadow-lg transition-all duration-500 flex flex-col h-full rounded-sm group">
      <div className="flex justify-between items-start mb-4">
        <span className="font-heading text-4xl text-[#E5E0D6] group-hover:text-[#8B5E3C]/10 transition-colors">{num}</span>
        <div className="text-[#A1A1A6] group-hover:text-[#8B5E3C] transition-colors">{icon}</div>
      </div>
      <h4 className="font-heading text-xl text-[#2D2D2D] mb-3">{title}</h4>
      <p className="font-body text-sm text-[#6E6E73] leading-relaxed">{desc}</p>
    </div>
  );
}