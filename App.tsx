import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen, Clock, ChevronRight, ChevronDown, ChevronUp, ArrowRight, ArrowLeft,
  X, Star, Cloud, Feather, Gem, Sparkles, Wand2, HelpCircle, Image as ImageIcon,
  Briefcase, RotateCw, CheckCircle2, XCircle, Terminal, Music, File, Paperclip,
  Sun, Moon, User, Bot, Play, RefreshCw, Globe, Maximize2, Quote, Heart,
  Trash2, Search, Settings, Key, Lock, LogOut, Cpu, LayoutGrid, AlertCircle
} from "lucide-react";
import Guide from "./Guide";
import { THEME, TS_PLAYLIST, INSPIRATIONS, TRANSLATIONS, VIDEO_IDS } from "./constants";
import { optimizePrompt, generateContent } from "./services/geminiService";
import { HistoryItem, PromptInputs } from "./types";

// ============================================================================
// Shared Components
// ============================================================================

function AnimatedLogo() {
  const [iconIndex, setIconIndex] = useState(0);
  const icons = [
    <Sparkles size={22} strokeWidth={1} className={THEME.textPrimary} key="1" />,
    <Cloud size={22} strokeWidth={1} className={THEME.textPrimary} key="2" />,
    <Star size={22} strokeWidth={1} className={THEME.textPrimary} key="3" />,
    <Feather size={22} strokeWidth={1} className={THEME.textPrimary} key="4" />,
    <Gem size={22} strokeWidth={1} className={THEME.textPrimary} key="5" />,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIconIndex((prev) => (prev + 1) % icons.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [icons.length]);

  return (
    <div className="w-10 h-10 rounded-xl border border-[#E5E5E5] bg-white flex items-center justify-center shadow-sm">
      <div className="animate-in fade-in zoom-in-95 duration-1000">
        {icons[iconIndex]}
      </div>
    </div>
  );
}

function MinimalTab({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`pb-3 text-[11px] font-bold uppercase tracking-widest transition-all relative ${active ? "text-[#1C1C1E]" : "text-[#8E8E93] hover:text-[#1C1C1E]"
        }`}
    >
      {label}
      {active && (
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#1C1C1E]"></span>
      )}
    </button>
  );
}

function InputGroup({ label, placeholder, value, onChange, textarea }: any) {
  return (
    <div className="space-y-3 group">
      <label className="block text-[11px] font-bold uppercase tracking-widest text-[#8E8E93] group-focus-within:text-[#1C1C1E] transition-colors">
        {label}
      </label>
      {textarea ? (
        <textarea
          className={`w-full p-4 ${THEME.input} min-h-[120px] resize-none text-[14px] leading-relaxed rounded-none focus:ring-0 placeholder-[#C7C7CC]`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type="text"
          className={`w-full p-4 ${THEME.input} text-[14px] rounded-none focus:ring-0 placeholder-[#C7C7CC]`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

// ============================================================================
// Views
// ============================================================================

function LogicView({ t }: { t: any }) {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const handleCardClick = (cardKey: string) =>
    setExpandedCard(expandedCard === cardKey ? null : cardKey);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-medium text-[#1C1C1E] mb-3 font-serif tracking-tight">
          {t.logic.title}
        </h2>
        <div className="w-12 h-0.5 bg-[#1C1C1E] mx-auto opacity-20 mb-4"></div>
        <p className="text-[#6E6E73] text-[15px] max-w-xl mx-auto leading-relaxed">
          {t.logic.subtitle}
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8 mb-16 items-start">
        <InteractiveCard
          icon={<Briefcase size={20} strokeWidth={1.25} />}
          title={t.logic.role.title}
          subtitle="Identity"
          desc={t.logic.role.desc}
          isExpanded={expandedCard === "role"}
          onClick={() => handleCardClick("role")}
          details={t.logic.card_details.role}
        />
        <InteractiveCard
          icon={<BookOpen size={20} strokeWidth={1.25} />}
          title={t.logic.context.title}
          subtitle="Background"
          desc={t.logic.context.desc}
          isExpanded={expandedCard === "context"}
          onClick={() => handleCardClick("context")}
          details={t.logic.card_details.context}
        />
        <InteractiveCard
          icon={<LayoutGrid size={20} strokeWidth={1.25} />}
          title={t.logic.format.title}
          subtitle="Output Style"
          desc={t.logic.format.desc}
          isExpanded={expandedCard === "format"}
          onClick={() => handleCardClick("format")}
          details={t.logic.card_details.format}
        />
      </div>
      <div className="border-t border-[#E5E5E5] pt-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-3 opacity-60">
            <div className="flex items-center gap-2 text-[#8E8E93] font-medium text-[11px] uppercase tracking-widest">
              <XCircle size={14} strokeWidth={1.5} /> {t.logic.comparison_bad}
            </div>
            <p className="text-xl font-serif text-[#1C1C1E] italic">
              {t.logic.comparison_bad_ex}
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#1C1C1E] font-medium text-[11px] uppercase tracking-widest">
              <CheckCircle2 size={14} strokeWidth={1.5} />{" "}
              {t.logic.comparison_good}
            </div>
            <p className="text-[15px] text-[#4A4A4A] leading-loose font-serif">
              {t.logic.comparison_good_ex}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InteractiveCard({ icon, title, subtitle, desc, isExpanded, onClick, details }: any) {
  return (
    <div
      onClick={onClick}
      className={`relative flex flex-col items-center text-center p-6 border rounded-sm transition-all duration-500 cursor-pointer group bg-white ${isExpanded
        ? "border-[#1C1C1E] shadow-md ring-1 ring-[#1C1C1E]/5 scale-[1.02] z-10"
        : "border-[#E5E5E5] hover:border-[#8E8E93] hover:shadow-sm"
        }`}
    >
      <div className="mb-4 text-[#1C1C1E] transition-transform duration-500 group-hover:scale-110">
        {icon}
      </div>
      <div className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-widest mb-1 opacity-60">
        {subtitle}
      </div>
      <h3 className="text-sm font-bold text-[#1C1C1E] uppercase tracking-widest mb-3">
        {title}
      </h3>
      <p className="text-[13px] text-[#6E6E73] leading-relaxed font-serif italic mb-2">
        {desc}
      </p>
      <div className="mt-2 text-[#8E8E93] transition-transform duration-500">
        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </div>
      <div
        className={`grid transition-all duration-500 ease-in-out overflow-hidden ${isExpanded
          ? "grid-rows-[1fr] opacity-100 mt-6 pt-6 border-t border-[#F2F0EB]"
          : "grid-rows-[0fr] opacity-0"
          }`}
      >
        <div className="min-h-0 text-left space-y-4">
          <div>
            <span className="text-[11px] font-bold text-[#1C1C1E] uppercase tracking-wide block mb-1">
              Why it matters
            </span>
            <p className="text-[13px] text-[#4A4A4A] leading-relaxed">
              {details.why}
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#1C1C1E] uppercase tracking-wide block mb-1">
              Examples
            </span>
            <ul className="text-[13px] text-[#4A4A4A] leading-relaxed list-disc list-outside ml-4 space-y-1">
              {details.examples.map((ex: string, i: number) => (
                <li key={i}>{ex}</li>
              ))}
            </ul>
          </div>
          <div className="bg-[#F9F8F6] p-3 rounded-sm border border-[#EBEAE5] mt-2">
            <p className="text-[12px] text-[#8B5E3C] font-medium font-serif italic">
              {details.tip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExamplesView({ t }: { t: any }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const cases = t.examples.cases;
  const logicCases = t.examples.logic_cases;

  const currentCase = cases[currentIndex];
  const currentLogic = logicCases[currentIndex];

  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    // Use changedTouches for touchend event
    const endX = e.changedTouches[0].clientX;
    const distance = touchStart.current - endX;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext(); // Swipe Left -> Next
    } else if (isRightSwipe) {
      handlePrev(); // Swipe Right -> Prev
    }
  };

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex((prev) => (prev + 1) % cases.length), 200);
  };
  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length), 200);
  };

  const getIcon = (cat: string) => {
    if (cat.includes("Event") || cat.includes("活動")) return <Music size={48} strokeWidth={1} className="text-[#8B5E3C]" />;
    if (cat.includes("Engineer") || cat.includes("程式")) return <Terminal size={48} strokeWidth={1} className="text-[#4A4A4A]" />;
    if (cat.includes("Business") || cat.includes("商業")) return <Briefcase size={48} strokeWidth={1} className="text-[#6E6E73]" />;
    return <Star size={48} strokeWidth={1} className="text-[#8B5E3C]" />;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px]">
      <div
        className="relative w-full max-w-md h-[500px] perspective-1000 touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <button
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
          className="absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2 p-3 rounded-full bg-white shadow-md border border-[#E5E5E5] text-[#6E6E73] hover:text-[#1C1C1E] hover:scale-110 transition-all z-10 flex"
        >
          <ArrowLeft size={20} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
          className="absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2 p-3 rounded-full bg-white shadow-md border border-[#E5E5E5] text-[#6E6E73] hover:text-[#1C1C1E] hover:scale-110 transition-all z-10 flex"
        >
          <ArrowRight size={20} />
        </button>
        <div
          className={`relative w-full h-full transition-transform duration-700 transform-style-3d cursor-pointer ${isFlipped ? "rotate-y-180" : ""
            }`}
          onClick={() => {
            // Prevent flip if it was a swipe (basic heuristic: if touchEnd and touchStart differ significantly, it's a swipe, not a click)
            // However, onTouchEnd clears refs before onClick fires. 
            // Since we handle swipe in onTouchEnd, this onClick is strictly for mouse or tap-without-move.
            setIsFlipped(!isFlipped);
          }}
        >
          {/* Front */}
          <div className="absolute inset-0 w-full h-full bg-white rounded-[24px] shadow-xl border border-[#E5E5E5] backface-hidden flex flex-col items-center justify-center p-8 text-center group hover:shadow-2xl transition-shadow">
            <div className="mb-8 p-6 bg-[#F9F8F6] rounded-full border border-[#F2F0EB] group-hover:scale-110 transition-transform duration-500">
              {getIcon(currentCase.cat)}
            </div>
            <div className="text-[11px] font-bold text-[#8E8E93] uppercase tracking-[0.2em] mb-4">
              {currentCase.cat}
            </div>
            <h3 className="text-3xl font-serif text-[#1C1C1E] mb-6 leading-tight">
              {currentCase.title}
            </h3>
            <div className="mt-auto flex items-center gap-2 text-[10px] font-bold text-[#8B5E3C] uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
              <RotateCw size={12} /> Tap to Flip
            </div>
          </div>
          {/* Back */}
          <div className="absolute inset-0 w-full h-full bg-[#F9F8F6] rounded-[24px] shadow-xl border border-[#E5E5E5] backface-hidden rotate-y-180 flex flex-col p-8 overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center mb-6 border-b border-[#E5E0D6] pb-4">
              <h4 className="font-serif text-lg text-[#1C1C1E]">
                Logic Breakdown
              </h4>
              <RotateCw size={14} className="text-[#8E8E93]" />
            </div>
            <div className="space-y-6 flex-1">
              <div className="bg-white p-4 rounded-lg border border-[#E5E0D6] shadow-sm">
                <div className="text-[10px] font-bold text-[#8B5E3C] uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Star size={10} /> Goal
                </div>
                <div className="text-[13px] text-[#2D2D2D] leading-relaxed line-clamp-2">
                  {currentLogic?.goal}
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#E5E0D6] shadow-sm">
                <div className="text-[10px] font-bold text-[#4A4A4A] uppercase tracking-wider mb-1 flex items-center gap-1">
                  <BookOpen size={10} /> Context
                </div>
                <div className="text-[13px] text-[#2D2D2D] leading-relaxed line-clamp-2">
                  {currentLogic?.context}
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#E5E0D6] shadow-sm">
                <div className="text-[10px] font-bold text-[#6E6E73] uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Sparkles size={10} /> Output
                </div>
                <div className="text-[13px] text-[#2D2D2D] leading-relaxed line-clamp-2">
                  {currentLogic?.output}
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E5E0D6]">
              <div className="flex items-start gap-2 opacity-50 mb-2">
                <XCircle size={14} className="mt-0.5 shrink-0" />
                <div className="text-[12px] italic line-through">
                  {currentCase.bad}
                </div>
              </div>
              <div className="flex items-start gap-2 text-[#1C1C1E]">
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-[#34C759]"
                />
                <div className="text-[12px] font-medium line-clamp-2">
                  {currentCase.good}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-2 mt-8">
        {cases.map((_: any, idx: number) => (
          <button
            key={idx}
            onClick={() => {
              setIsFlipped(false);
              setCurrentIndex(idx);
            }}
            className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex
              ? "bg-[#2D2D2D] w-4"
              : "bg-[#E5E5E5] hover:bg-[#8E8E93]"
              }`}
          />
        ))}
      </div>
    </div>
  );
}

function BuilderView({ t, addToHistory, onTaskComplete, apiKey, model }: any) {
  const [inputs, setInputs] = useState<PromptInputs>({
    role: "",
    context: "",
    task: "",
    format: "",
    files: [],
  });
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [showCheatSheet, setShowCheatSheet] = useState(false);
  const [viewMode, setViewMode] = useState("prompt");
  const [chatHistory, setChatHistory] = useState<any[]>([]);
  const [userFollowUp, setUserFollowUp] = useState("");
  const [isGeminiThinking, setIsGeminiThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [wizardStep, setWizardStep] = useState(0);
  const intervalRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDarkConsole, setIsDarkConsole] = useState(true);

  useEffect(() => {
    const fileText =
      inputs.files.length > 0
        ? `\n\n[${t.builder.labels.files}]:\n${inputs.files
          .map((f) => `- ${f}`)
          .join("\n")}`
        : "";
    const text = `Role: ${inputs.role || "..."}\n\nContext:\n${inputs.context || "..."
      }\n\nTask:\n${inputs.task || "..."}\n\nFormat:\n${inputs.format || "..."
      }${fileText}`;
    setGeneratedPrompt(text);
  }, [inputs, t]);

  useEffect(() => {
    if (scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [chatHistory, isGeminiThinking]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleOptimize = async () => {
    setIsProcessing(true);
    const optimized = await optimizePrompt(model, inputs);
    if (optimized) {
      setInputs((prev) => ({
        ...prev,
        role: optimized.role || prev.role,
        context: optimized.context || prev.context,
        task: optimized.task || prev.task,
        format: optimized.format || prev.format,
      }));
    }
    setIsProcessing(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompt);
    onTaskComplete();
    addToHistory({ ...inputs, type: "Copied" });
  };

  const handleRun = async () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setViewMode("chat");
    setIsGeminiThinking(true);
    setChatHistory([]);
    addToHistory({ ...inputs, type: "Run" });
    const initialUserMsg = { role: "user", text: generatedPrompt };
    setChatHistory([initialUserMsg]);

    // Call Gemini
    const responseText = await generateContent(model, generatedPrompt, []);

    setChatHistory((prev) => [...prev, { role: "model", text: "" }]);
    setIsGeminiThinking(false);

    let currentText = "";
    let i = 0;
    intervalRef.current = setInterval(() => {
      currentText += responseText.charAt(i);
      setChatHistory((prev) => {
        const newHistory = [...prev];
        newHistory[newHistory.length - 1] = {
          role: "model",
          text: currentText,
        };
        return newHistory;
      });
      i++;
      if (i >= responseText.length) {
        clearInterval(intervalRef.current);
        setTimeout(() => {
          onTaskComplete();
        }, 2000);
      }
    }, 20);
  };

  const handleFollowUpSubmit = async (text = userFollowUp) => {
    if (!text.trim()) return;
    const userMsg = { role: "user", text: text };
    setChatHistory((prev) => [...prev, userMsg]);
    setUserFollowUp("");
    setIsGeminiThinking(true);

    // Call Gemini with history logic simplified
    const responseText = await generateContent(model, text, chatHistory);

    setChatHistory((prev) => [...prev, { role: "model", text: "" }]);
    setIsGeminiThinking(false);

    let currentText = "";
    let i = 0;
    intervalRef.current = setInterval(() => {
      currentText += responseText.charAt(i);
      setChatHistory((prev) => {
        const newHistory = [...prev];
        newHistory[newHistory.length - 1] = {
          role: "model",
          text: currentText,
        };
        return newHistory;
      });
      i++;
      if (i >= responseText.length) clearInterval(intervalRef.current);
    }, 20);
  };

  const handleAddFile = (e: any) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map((f: any) => f.name);
      setInputs((prev) => ({ ...prev, files: [...prev.files, ...newFiles] }));
    }
  };

  const wizardQuestions = [
    {
      question: t.builder.wizard.q1,
      options: [
        { label: t.builder.wizard.opt_copy, action: () => setInputs((p) => ({ ...p, role: "Professional Copywriter", format: "Engaging tone with emojis" })) },
        { label: t.builder.wizard.opt_code, action: () => setInputs((p) => ({ ...p, role: "Senior Engineer", format: "Code block with comments" })) },
        { label: t.builder.wizard.opt_mail, action: () => setInputs((p) => ({ ...p, role: "Executive Assistant", format: "Formal and concise" })) },
      ],
    },
    {
      question: t.builder.wizard.q2,
      options: [
        { label: "Gen Z", action: () => setInputs((p) => ({ ...p, context: p.context + " Target: Trend-savvy youth." })) },
        { label: "Executives", action: () => setInputs((p) => ({ ...p, context: p.context + " Target: Data-driven executives." })) },
      ],
    },
  ];

  const handleWizardSelect = (action: any) => {
    action();
    if (wizardStep < wizardQuestions.length - 1) setWizardStep((prev) => prev + 1);
    else setShowWizard(false);
  };

  const Tooltip = ({ text, children }: any) => (
    <div className="group relative flex items-center justify-center">
      {children}
      <div className="absolute top-full mt-2 px-3 py-1.5 bg-[#1C1C1E]/95 backdrop-blur text-white text-[10px] font-bold uppercase tracking-widest rounded shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none z-50 translate-y-[-5px] group-hover:translate-y-0">
        {text}
      </div>
    </div>
  );

  return (
    <div className="grid lg:grid-cols-2 gap-12 h-[calc(100vh-200px)] min-h-[600px] relative">
      {/* Wizard Modal */}
      {showWizard && (
        <div className="absolute inset-0 z-50 bg-white/95 backdrop-blur-xl rounded-[4px] flex flex-col items-center justify-center p-8 animate-in fade-in duration-300 border border-[#E5E5E5]">
          <button onClick={() => setShowWizard(false)} className="absolute top-6 right-6 text-[#8E8E93] hover:text-black">
            <X size={20} />
          </button>
          <div className="w-full max-w-sm space-y-8 text-center">
            <h3 className="text-2xl font-serif">{wizardQuestions[wizardStep].question}</h3>
            <div className="grid gap-4">
              {wizardQuestions[wizardStep].options.map((opt, i) => (
                <button key={i} onClick={() => handleWizardSelect(opt.action)} className="w-full py-3 border hover:bg-gray-50 transition-colors">
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Cheatsheet Modal */}
      {showCheatSheet && (
        <div className="absolute inset-0 z-50 bg-white/95 backdrop-blur-xl rounded-[4px] flex items-center justify-center p-4 animate-in fade-in duration-300 border border-[#E5E5E5]" onClick={() => setShowCheatSheet(false)}>
          <div className="max-w-md w-full p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-serif italic text-[#1C1C1E]">{t.builder.cheatsheet.title}</h3>
              <button onClick={() => setShowCheatSheet(false)}><X size={20} className="text-[#8E8E93]" strokeWidth={1.5} /></button>
            </div>
            <div className="space-y-6 font-serif text-[15px] text-[#4A4A4A] leading-relaxed">
              <div className="pl-4 border-l border-[#1C1C1E]">
                <strong className="text-[#1C1C1E] block text-xs font-sans font-bold uppercase tracking-widest mb-1">
                  1. {t.builder.labels.role}
                </strong>
                "You are a{" "}
                <span className="border-b border-[#1C1C1E]">Senior Editor</span>
                ..."
              </div>
              <div className="pl-4 border-l border-[#E5E5E5]">
                <strong className="text-[#1C1C1E] block text-xs font-sans font-bold uppercase tracking-widest mb-1">
                  2. {t.builder.labels.context}
                </strong>
                "I am writing a blog about..."
              </div>
              <div className="pl-4 border-l border-[#E5E5E5]">
                <strong className="text-[#1C1C1E] block text-xs font-sans font-bold uppercase tracking-widest mb-1">
                  3. {t.builder.labels.task}
                </strong>
                "Please refine the tone..."
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Left Column: Input */}
      <div className="flex flex-col h-full bg-white/50 rounded-lg border border-[#EBEAE5] overflow-hidden">
        <div className="flex justify-between items-end px-6 py-4 border-b border-[#E5E5E5] bg-white relative z-20">
          <div className="flex gap-2 items-center">
            <h3 className="font-serif text-2xl text-[#1C1C1E]">{t.builder.input_title}</h3>
            <button onClick={handleRun} disabled={isGeminiThinking} className="ml-2 w-8 h-8 bg-[#2D2D2D] text-white rounded-full flex items-center justify-center hover:bg-black transition-colors shadow-sm">
              {isGeminiThinking ? <RefreshCw size={14} className="animate-spin" /> : <Play size={14} fill="currentColor" />}
            </button>
          </div>
          <div className="flex gap-3">
            <Tooltip text={t.builder.tooltips.cheat}>
              <button onClick={() => setShowCheatSheet(true)} className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"><ImageIcon size={14} /></button>
            </Tooltip>
            <Tooltip text={t.builder.tooltips.guide}>
              <button onClick={() => setShowWizard(true)} className="text-[11px] border px-3 py-1.5 rounded-full flex items-center gap-1.5 hover:bg-gray-50"><HelpCircle size={14} /> {t.builder.wizard.btn}</button>
            </Tooltip>
            <Tooltip text={t.builder.tooltips.optimize}>
              <button onClick={handleOptimize} disabled={isProcessing} className="text-[11px] border px-3 py-1.5 rounded-full flex items-center gap-1.5 hover:bg-gray-50">
                {isProcessing ? <Sparkles size={14} className="animate-spin" /> : <Wand2 size={14} />} {t.builder.auto_optimize}
              </button>
            </Tooltip>
          </div>
        </div>

        <div className="space-y-6 overflow-y-auto p-6 custom-scrollbar flex-1 relative z-10">
          <InputGroup label={t.builder.labels.role} placeholder={t.builder.placeholders.role} value={inputs.role} onChange={(v: string) => setInputs({ ...inputs, role: v })} />
          <InputGroup label={t.builder.labels.context} placeholder={t.builder.placeholders.context} value={inputs.context} onChange={(v: string) => setInputs({ ...inputs, context: v })} textarea />

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="block text-[11px] font-bold uppercase tracking-widest text-[#8E8E93]">{t.builder.labels.files}</label>
              <button onClick={() => fileInputRef.current?.click()} className="text-[10px] text-[#007AFF] hover:underline flex items-center gap-1"><Paperclip size={10} /> Add File</button>
              <input type="file" ref={fileInputRef} className="hidden" multiple onChange={handleAddFile} />
            </div>
            {inputs.files.length === 0 ? (
              <div onClick={() => fileInputRef.current?.click()} className="border border-dashed border-[#E5E5E5] rounded-md p-4 text-center cursor-pointer hover:bg-[#F9F8F6] transition-colors">
                <p className="text-[12px] text-[#A1A1A6]">Drop files here or click to upload</p>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {inputs.files.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[#F2F0EB] px-3 py-1.5 rounded-full text-[12px] text-[#1C1C1E] border border-[#E5E5E5]">
                    <File size={12} className="text-[#8B5E3C]" /> {f} <button onClick={() => setInputs(p => ({ ...p, files: p.files.filter((_, idx) => idx !== i) }))} className="text-[#8E8E93] hover:text-red-500 ml-1"><X size={10} /></button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <InputGroup label={t.builder.labels.task} placeholder={t.builder.placeholders.task} value={inputs.task} onChange={(v: string) => setInputs({ ...inputs, task: v })} />
          <InputGroup label={t.builder.labels.format} placeholder={t.builder.placeholders.format} value={inputs.format} onChange={(v: string) => setInputs({ ...inputs, format: v })} />

          <button onClick={handleRun} disabled={isGeminiThinking} className="w-full py-4 bg-[#2D2D2D] text-white font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-black transition-all flex items-center justify-center gap-2 mt-4 shadow-md">
            {isGeminiThinking ? "Processing..." : t.builder.run} <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Right Column: Console */}
      <div className={`${isDarkConsole ? "bg-[#1C1C1E] text-[#F2F2F7]" : "bg-[#FFFFFF] text-[#1C1C1E] border border-[#EBEAE5]"} rounded-sm shadow-2xl flex flex-col overflow-hidden relative transition-colors duration-500`}>
        <div className={`px-8 py-5 border-b flex justify-between items-center ${isDarkConsole ? "border-white/10 bg-white/5" : "border-[#EBEAE5] bg-[#F9F8F6]"}`}>
          <div className="flex gap-6">
            <button onClick={() => setViewMode("prompt")} className={`text-[11px] font-bold uppercase tracking-widest transition-colors pb-1 border-b-2 ${viewMode === "prompt" ? (isDarkConsole ? "text-white border-white" : "text-[#2D2D2D] border-[#2D2D2D]") : (isDarkConsole ? "text-white/40 border-transparent" : "text-[#A1A1A6] border-transparent")}`}>{t.builder.tabs.prompt}</button>
            <button onClick={() => setViewMode("chat")} className={`text-[11px] font-bold uppercase tracking-widest transition-colors pb-1 border-b-2 ${viewMode === "chat" ? (isDarkConsole ? "text-white border-white" : "text-[#2D2D2D] border-[#2D2D2D]") : (isDarkConsole ? "text-white/40 border-transparent" : "text-[#A1A1A6] border-transparent")}`}>{t.builder.tabs.chat}</button>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setIsDarkConsole(!isDarkConsole)} className={`p-1.5 rounded-full transition-colors ${isDarkConsole ? "bg-white/10 hover:bg-white/20 text-white" : "bg-[#EBEAE5] hover:bg-[#E5E0D6] text-[#2D2D2D]"}`}>{isDarkConsole ? <Sun size={12} /> : <Moon size={12} />}</button>
            {viewMode === "prompt" && <button onClick={handleCopy} className={`text-[11px] font-medium uppercase tracking-wider transition-colors border px-3 py-1 rounded-sm ${isDarkConsole ? "border-white/20 hover:text-white hover:bg-white/10" : "border-[#EBEAE5] hover:text-[#2D2D2D] hover:bg-[#F2F0EB]"}`}>{t.builder.copy}</button>}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6" ref={scrollRef}>
          {viewMode === "prompt" ? (
            <div className="font-mono text-[13px] leading-relaxed opacity-90 whitespace-pre-wrap">{generatedPrompt}</div>
          ) : (
            <div className="space-y-6">
              {chatHistory.length === 0 && <div className="text-center opacity-30 mt-20"><Bot size={48} className="mx-auto mb-4" strokeWidth={1} /><p>Ready to Run...</p></div>}
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? (isDarkConsole ? "bg-white/10" : "bg-[#2D2D2D] text-white") : "bg-gradient-to-br from-[#007AFF] to-[#5856D6] text-white"}`}>
                    {msg.role === "user" ? <User size={14} /> : <Sparkles size={14} />}
                  </div>
                  <div className={`text-[13px] leading-relaxed p-4 rounded-xl max-w-[85%] ${msg.role === "user" ? (isDarkConsole ? "bg-white/10" : "bg-[#F2F0EB]") : (isDarkConsole ? "bg-[#2C2C2E]" : "bg-[#F9F8F6]")}`}>
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  </div>
                </div>
              ))}
              {isGeminiThinking && <div className="flex gap-4"><div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#007AFF] to-[#5856D6] flex items-center justify-center shrink-0 animate-pulse"><Sparkles size={14} className="text-white" /></div><div className="text-[12px] flex items-center h-8 opacity-50">Thinking...</div></div>}
            </div>
          )}
        </div>

        {viewMode === "chat" && (
          <div className={`p-4 border-t ${isDarkConsole ? "border-white/10 bg-[#2C2C2E]" : "border-[#EBEAE5] bg-[#FFFFFF]"}`}>
            <div className="flex gap-2 mb-3 overflow-x-auto pb-2 no-scrollbar">
              {["Make it shorter", "More professional", "Translate to English"].map(action => (
                <button key={action} onClick={() => handleFollowUpSubmit(action)} className={`px-3 py-1 rounded-full text-[10px] whitespace-nowrap border ${isDarkConsole ? "border-white/10 bg-white/5" : "border-[#EBEAE5] bg-[#F2F0EB]"}`}>{action}</button>
              ))}
            </div>
            <div className="relative">
              <input type="text" className={`w-full border rounded-full py-3 pl-5 pr-12 text-[13px] focus:outline-none ${isDarkConsole ? "bg-[#1C1C1E] border-white/10 text-white" : "bg-[#F9F8F6] border-[#EBEAE5] text-[#2D2D2D]"}`} placeholder={t.builder.chat_placeholder} value={userFollowUp} onChange={(e) => setUserFollowUp(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleFollowUpSubmit()} disabled={isGeminiThinking} />
              <button onClick={() => handleFollowUpSubmit()} disabled={!userFollowUp.trim() || isGeminiThinking} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#2D2D2D] text-white flex items-center justify-center"><ArrowRight size={14} /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function HistoryView({ t, history, onDelete }: { t: any, history: HistoryItem[], onDelete: (id: number) => void }) {
  const [filter, setFilter] = useState("All");

  // Smart Filter Logic
  const getCategory = (item: HistoryItem) => {
    const text = (item.role + " " + item.context).toLowerCase();
    if (text.includes("marketing") || text.includes("post") || text.includes("social")) return "Marketing";
    if (text.includes("code") || text.includes("python") || text.includes("developer")) return "Coding";
    if (text.includes("design") || text.includes("creative") || text.includes("story")) return "Creative";
    return "Business";
  };

  const filteredHistory = filter === "All" ? history : history.filter(h => getCategory(h) === filter);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {["All", "Marketing", "Coding", "Creative", "Business"].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all ${filter === cat ? "bg-[#1C1C1E] text-white border-[#1C1C1E]" : "bg-white text-[#8E8E93] border-[#E5E5E5] hover:border-[#8E8E93]"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredHistory.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-sm shadow-sm border border-[#E5E5E5] hover:shadow-md transition-shadow group relative">
            <div className="absolute top-4 right-4 text-[10px] text-[#A1A1A6] font-mono">{item.date}</div>
            <div className="mb-4">
              <div className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-widest mb-1">{item.type}</div>
              <h3 className="text-lg font-serif font-medium text-[#1C1C1E]">{item.role || "Untitled Role"}</h3>
            </div>
            <div className="space-y-2 mb-6">
              <p className="text-[13px] text-[#4A4A4A] line-clamp-2"><span className="font-bold text-[#1C1C1E]">Context:</span> {item.context}</p>
              <p className="text-[13px] text-[#4A4A4A] line-clamp-1"><span className="font-bold text-[#1C1C1E]">Task:</span> {item.task}</p>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-[#F2F0EB]">
              <span className="px-2 py-1 bg-[#F9F8F6] rounded text-[10px] text-[#8B5E3C] font-medium uppercase tracking-wider">{getCategory(item)}</span>
              <div className="flex gap-3">
                <button
                  onClick={() => onDelete(item.id)}
                  className="text-[#8E8E93] hover:text-red-500 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
                <button className="text-[11px] font-bold text-[#1C1C1E] uppercase hover:underline" onClick={() => navigator.clipboard.writeText(`Role: ${item.role}\nContext: ${item.context}\nTask: ${item.task}`)}>Copy Full Prompt</button>
              </div>
            </div>
          </div>
        ))}
        {filteredHistory.length === 0 && (
          <div className="col-span-2 text-center py-20 text-[#A1A1A6] italic font-serif">No archives found in this category.</div>
        )}
      </div>
    </div>
  );
}

function RewardLetter({ lyric, onClose }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 800);
  };
  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#2D2D2D]/40 backdrop-blur-sm transition-opacity duration-700 ${isClosing ? "opacity-0" : "opacity-100"}`}>
      {!isOpen ? (
        <div onClick={handleOpen} className="relative w-full max-w-[380px] aspect-[1.5] cursor-pointer group animate-in zoom-in-95 duration-500">
          <div className="absolute inset-0 bg-[#A63C3C] shadow-[0_20px_50px_rgba(166,60,60,0.3)] rounded-sm transform transition-transform group-hover:scale-[1.02] duration-500 border border-[#8C2E2E]">
            <div className="absolute inset-0 border-[24px] border-[#9E3636] border-t-0 border-b-[100px] rounded-b-sm clip-triangle"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-12 text-center z-10">
              <div className="font-serif italic text-white/70 text-xs tracking-[0.2em] uppercase mb-2">Special Delivery</div>
              <div className="font-serif text-2xl text-white tracking-wide font-medium">To: Chieh Yi</div>
            </div>
            <div className="absolute top-[65%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 group-hover:scale-105 transition-transform duration-500">
              <div className="w-14 h-14 rounded-full bg-[#D4AF37] shadow-lg flex items-center justify-center border border-[#B39226]">
                <Star fill="#8C701B" className="text-[#8C701B]" size={20} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={`bg-[#FDFDFD] max-w-[480px] w-full rounded-sm shadow-2xl p-12 relative transform transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${isClosing ? "-translate-y-[100vh] opacity-0" : "translate-y-0 opacity-100"}`}>
          <div className="relative z-10 text-center">
            <div className="mb-6 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#A63C3C]/10 text-[#A63C3C] mb-6"><Heart fill="currentColor" size={18} /></div>
            <h2 className="text-3xl font-medium mb-4 text-[#1C1C1E] font-serif tracking-tight">You Made It Happen!</h2>
            <div className="mb-10 relative py-8 px-6 bg-[#F9F8F6] border border-[#EBEAE5] rounded-sm">
              <Quote size={24} className="absolute top-4 left-4 text-[#E5E5E5]" fill="currentColor" />
              <p className="text-xl font-serif text-[#1C1C1E] italic leading-relaxed mb-4">"{lyric?.text}"</p>
              <div className="text-[11px] font-bold text-[#8B5E3C] uppercase tracking-widest flex items-center justify-center gap-2">
                <span className={`w-2 h-2 rounded-full bg-gradient-to-br ${lyric?.gradient}`}></span>{lyric?.song} • {lyric?.album}
              </div>
            </div>
            <div className="pt-6 border-t border-[#F2F0EB] flex flex-col items-center gap-4">
              <div className="font-serif italic text-[#8E8E93] text-sm">Keep shining, <span className="text-[#1C1C1E] not-italic">Xiu</span></div>
              <button onClick={handleClose} className="text-[12px] font-bold text-[#1C1C1E] tracking-[0.1em] uppercase hover:text-[#8B5E3C] transition-colors border-b border-[#1C1C1E] pb-0.5 hover:border-[#8B5E3C]">Close & Continue</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LyricCardModal({ lyric, onClose, onNext }: any) {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#2D2D2D]/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}>
      <div className="bg-[#FDFDFD] max-w-[420px] w-full rounded-sm shadow-2xl p-10 relative overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${lyric.gradient}`}></div>
        <button onClick={onClose} className="absolute top-4 right-4 text-[#A1A1A6] hover:text-[#2D2D2D] transition-colors"><X size={20} /></button>
        <div className="flex flex-col items-center text-center mb-8 mt-4">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${lyric.gradient} flex items-center justify-center shadow-md mb-6`}>
            <Quote size={32} className="text-white/90" fill="currentColor" />
          </div>
          <h3 className="text-2xl font-serif italic text-[#1C1C1E] leading-snug mb-2">"{lyric.text}"</h3>
        </div>
        <div className="flex justify-center">
          <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="flex items-center gap-2 px-5 py-2 bg-[#F2F0EB] hover:bg-[#EBEAE5] text-[#6E6E73] hover:text-[#2D2D2D] text-[11px] font-bold uppercase tracking-widest rounded-full transition-all">Next Quote <ArrowRight size={12} /></button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Main App
// ============================================================================

export default function App() {
  const [showGuide, setShowGuide] = useState(true);
  const [activeTab, setActiveTab] = useState("logic");
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("prompt_history");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Failed to parse history", e);
        }
      }
    }
    return [];
  });
  const [showWelcome, setShowWelcome] = useState(false);
  const [lang, setLang] = useState("zh-TW");
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "AIzaSyDCdO6D1PZ3pM806P__hb8NriXGmRqbOt0");
  const [model, setModel] = useState(() => localStorage.getItem("gemini_model") || "gemini-2.5-flash");
  const [showKeyModal, setShowKeyModal] = useState(false);

  // Welcome Letter Logic
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isFlyingAway, setIsFlyingAway] = useState(false);
  const handleOpenLetter = () => setIsLetterOpen(true);
  const handleCloseWelcome = () => {
    setIsFlyingAway(true);
    setTimeout(() => {
      setShowWelcome(false);
      setActiveTab("logic");
    }, 800);
  };

  const t = TRANSLATIONS[lang];

  // Lyric & Reward State
  const [currentInspirationIndex, setCurrentInspirationIndex] = useState(0);
  const [showReward, setShowReward] = useState(false);
  const [showLyricCard, setShowLyricCard] = useState(false);
  const currentInspiration = INSPIRATIONS[currentInspirationIndex];

  const nextInspiration = () => setCurrentInspirationIndex((prev) => (prev + 1) % INSPIRATIONS.length);
  const addToHistory = (newEntry: PromptInputs & { type: string }) => {
    setHistory((prev) => [{ ...newEntry, id: Date.now(), date: new Date().toLocaleDateString() }, ...prev]);
  };
  const deleteFromHistory = (id: number) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };
  const handleTaskComplete = () => setShowReward(true);

  useEffect(() => {
    localStorage.setItem("prompt_history", JSON.stringify(history));
  }, [history]);

  useEffect(() => { localStorage.setItem("gemini_api_key", apiKey); }, [apiKey]);
  useEffect(() => { localStorage.setItem("gemini_model", model); }, [model]);

  // Scroll to top when welcome closes
  useEffect(() => {
    if (!showWelcome) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [showWelcome]);

  // Handle Enter App from Guide
  const handleEnterApp = () => {
    setShowGuide(false);
    setShowWelcome(true);
  };

  if (showGuide) {
    return <Guide onEnter={handleEnterApp} />;
  }

  return (
    <div className={`min-h-screen ${THEME.bg} font-sans text-[#2D2D2D] pb-20 selection:bg-[#EBEAE5] overflow-x-hidden`} style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif' }}>

      {/* Background Texture */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {/* --- Model Settings Modal --- */}
      {showKeyModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#2D2D2D]/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-xl shadow-2xl p-8 relative border border-[#E5E5E5]">
            <button onClick={() => setShowKeyModal(false)} className="absolute top-4 right-4 text-[#A1A1A6] hover:text-[#2D2D2D]"><X size={20} /></button>
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-3 text-indigo-600"><Cpu size={24} /></div>
              <h3 className="text-xl font-serif font-bold text-[#1C1C1E]">Intelligence Settings</h3>
            </div>

            {/* Minimal Settings for Model Selection */}
            <div className="space-y-4">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8E93] mb-2">Select AI Model</label>
              {["gemini-3.0-pro", "gemini-2.5-flash", "gemini-2.5-flash-lite"].map(m => (
                <button key={m} onClick={() => setModel(m)} className={`w-full p-4 rounded-lg border text-left text-xs font-medium transition-all ${model === m ? "bg-indigo-50 border-indigo-500 text-indigo-900 shadow-sm" : "bg-white border-[#EBEAE5] text-[#6E6E73] hover:border-indigo-200"}`}>
                  <div className="flex items-center justify-between">
                    <span>{m}</span>
                    {model === m && <CheckCircle2 size={14} className="text-indigo-600" />}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E0D6]">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#8E8E93]">System Status</span>
                <div className="flex items-center gap-2 bg-[#F2F0EB] px-3 py-1.5 rounded-full border border-[#E5E0D6]">
                  <div className={`w-2 h-2 rounded-full ${apiKey ? 'bg-[#34C759] shadow-[0_0_6px_rgba(52,199,89,0.6)] animate-pulse' : 'bg-[#FF3B30]'}`}></div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${apiKey ? 'text-[#1C1C1E]' : 'text-[#FF3B30]'}`}>{apiKey ? 'Operational' : 'Disconnected'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- Reward Letter Modal --- */}
      {showReward && <RewardLetter lyric={currentInspiration} onClose={() => setShowReward(false)} />}

      {/* --- Lyric Card Modal --- */}
      {showLyricCard && <LyricCardModal lyric={currentInspiration} onClose={() => setShowLyricCard(false)} onNext={nextInspiration} />}

      {/* --- Welcome Letter Modal (Envelope) --- */}
      {showWelcome && (
        <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#2D2D2D]/20 backdrop-blur-sm transition-opacity duration-1000 ${isFlyingAway ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
          {!isLetterOpen ? (
            <div onClick={handleOpenLetter} className="relative w-full max-w-[500px] h-[320px] cursor-pointer group animate-in zoom-in-95 duration-700">
              <div className="absolute inset-0 bg-[#F2F0EB] shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-sm transform transition-transform group-hover:scale-[1.01] duration-500 border border-[#E5E0D6] flex flex-col items-center justify-center">

                {/* Envelope Flap (Visual only for sealed look) */}
                <div className="absolute top-0 w-0 h-0 border-l-[250px] border-l-transparent border-r-[250px] border-r-transparent border-t-[160px] border-t-[#EBE8E1] opacity-50 pointer-events-none"></div>

                <div className="text-center z-10 mt-[-140px] md:mt-[-150px]">
                  <div className="font-serif italic text-[#8E8E93] text-[10px] md:text-[12px] tracking-[0.35em] uppercase mb-4 md:mb-6">
                    Private Correspondence
                  </div>
                  <div className="font-serif text-3xl md:text-5xl text-[#1C1C1E] tracking-wide font-medium">
                    Chieh Yi
                  </div>
                </div>

                {/* Realistic Wax Seal */}
                <div className="absolute top-[200px] md:top-[190px] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 group-hover:scale-105 transition-transform duration-500">
                  <div className="w-20 h-20 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.3),inset_0_-4px_8px_rgba(0,0,0,0.2),inset_0_4px_8px_rgba(255,255,255,0.4)] flex items-center justify-center border-4 border-[#C5A059]/80"
                    style={{
                      background: "radial-gradient(circle at 30% 30%, #E6C888, #C5A059, #8C6E36)",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.25), inset 0 2px 6px rgba(255,255,255,0.4)"
                    }}>
                    <div className="w-14 h-14 rounded-full border-2 border-[#8C6E36]/30 flex items-center justify-center">
                      <span className="font-serif text-3xl font-bold text-[#5C3A18] opacity-80" style={{ textShadow: "0 1px 2px rgba(255,255,255,0.3), 0 -1px 1px rgba(0,0,0,0.2)" }}>X</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={`bg-[#FDFDFD] max-w-[480px] w-full rounded-sm shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] p-12 relative transform transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${isFlyingAway ? "-translate-y-[100vh] opacity-0" : "translate-y-0 opacity-100"}`}>
              <div className="relative z-10 text-center">
                <div className="mb-8"><div className="w-8 h-8 mx-auto border border-[#E5E5E5] rounded-full flex items-center justify-center text-[#8B5E3C]"><Feather size={14} strokeWidth={1.5} /></div></div>
                <h2 className="text-2xl font-medium mb-6 text-[#1C1C1E] font-serif tracking-tight">Dear 倢儀,</h2>
                <div className="space-y-6 text-[14px] text-[#555] leading-loose font-serif">
                  <p>這是為妳準備的專屬 <span className="font-sans font-medium text-[#1C1C1E] uppercase tracking-wider text-[11px] border-b border-[#E5E5E5] pb-0.5">Prompt Assistant</span>。</p>
                  <p>將繁複的思考化為極簡的積木。面對空白時，請將這裡視為妳的靈感工作室。</p>
                  <p>點擊 <span className="font-sans font-medium text-[#1C1C1E] text-[11px] bg-[#F2F0EB] px-2 py-1 rounded">Auto-Optimize</span>，讓想法自然成形。</p>
                </div>
                <div className="mt-12 pt-8 border-t border-[#F2F0EB] flex flex-col items-center gap-4">
                  <div className="font-serif italic text-[#8E8E93] text-sm">Yours, <span className="text-[#1C1C1E] not-italic">Xiu</span></div>
                  <button onClick={handleCloseWelcome} className="w-full py-3 bg-[#1C1C1E] text-white text-[12px] font-medium tracking-[0.1em] uppercase hover:bg-black transition-all rounded-sm flex items-center justify-center gap-3">開始創作 <ArrowRight size={12} /></button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#F9F8F6]/90 backdrop-blur-md border-b border-[#EBEAE5]">
        <div className="max-w-5xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <AnimatedLogo />
            <div className="flex flex-col"><span className="text-[13px] font-semibold tracking-wide text-[#1C1C1E] uppercase">{t.nav.title}</span><span className="text-[10px] text-[#8E8E93] tracking-widest uppercase">{t.nav.pro}</span></div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setShowKeyModal(true)} className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors border border-transparent hover:border-[#E5E5E5] px-2 py-1 rounded-full text-indigo-600 bg-indigo-50/50"><Lock size={12} /> {model.replace("gemini-", "").toUpperCase()}</button>
            <button onClick={() => setLang(prev => prev === "zh-TW" ? "en" : "zh-TW")} className="text-[11px] font-bold text-[#8E8E93] hover:text-[#1C1C1E] transition-colors uppercase tracking-widest flex items-center gap-1"><Globe size={12} /> {lang === "zh-TW" ? "EN" : "TW"}</button>
            <div className="flex items-center gap-3 pl-1 pr-1 md:pr-4 py-1 rounded-full border border-transparent hover:border-[#E5E5E5] transition-colors cursor-pointer group bg-white shadow-sm max-w-[34px] md:max-w-[240px]" onClick={() => setShowLyricCard(true)}>
              <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${currentInspiration.gradient} flex items-center justify-center shrink-0`}><Quote size={10} className="text-white" fill="currentColor" /></div>
              <div className="hidden md:flex flex-col overflow-hidden"><div className="flex items-center gap-1"><span className="text-[10px] font-medium leading-none text-[#1C1C1E] truncate w-full">"{currentInspiration.text}"</span></div><span className="text-[9px] text-[#8E8E93] leading-none mt-0.5 tracking-wide uppercase truncate w-full text-right">{currentInspiration.song}</span></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex justify-center mb-14">
          <div className="inline-flex border-b border-[#E5E5E5] space-x-8 px-4">
            <MinimalTab active={activeTab === "logic"} onClick={() => setActiveTab("logic")} label={t.nav.logic} />
            <MinimalTab active={activeTab === "examples"} onClick={() => setActiveTab("examples")} label={t.nav.examples} />
            <MinimalTab active={activeTab === "builder"} onClick={() => setActiveTab("builder")} label={t.nav.builder} />
            <MinimalTab active={activeTab === "history"} onClick={() => setActiveTab("history")} label={t.nav.history} />
          </div>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
          {activeTab === "logic" && <LogicView t={t} />}
          {activeTab === "examples" && <ExamplesView t={t} />}
          {activeTab === "builder" && <BuilderView t={t} addToHistory={addToHistory} onTaskComplete={handleTaskComplete} apiKey={apiKey} model={model} />}
          {activeTab === "history" && <HistoryView t={t} history={history} onDelete={deleteFromHistory} />}
        </div>
      </main>
    </div>
  );
}