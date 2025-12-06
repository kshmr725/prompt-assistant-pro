export interface PromptInputs {
  role: string;
  context: string;
  task: string;
  format: string;
  files: string[];
}

export interface HistoryItem extends PromptInputs {
  id: number;
  date: string;
  type: string; // 'Run' | 'Copied' | 'Saved'
}

export interface Translation {
  nav: {
    title: string;
    pro: string;
    logic: string;
    examples: string;
    builder: string;
    history: string;
  };
  logic: {
    title: string;
    subtitle: string;
    role: { title: string; desc: string };
    context: { title: string; desc: string };
    format: { title: string; desc: string };
    comparison_bad: string;
    comparison_bad_ex: string;
    comparison_good: string;
    comparison_good_ex: string;
    card_details: {
      role: { why: string; examples: string[]; tip: string };
      context: { why: string; examples: string[]; tip: string };
      format: { why: string; examples: string[]; tip: string };
    };
  };
  builder: {
    input_title: string;
    preview_title: string;
    chat_title: string;
    auto_optimize: string;
    copy: string;
    run: string;
    labels: {
      role: string;
      context: string;
      task: string;
      format: string;
      files: string;
    };
    placeholders: {
      role: string;
      context: string;
      task: string;
      format: string;
    };
    tooltips: {
      guide: string;
      cheat: string;
      optimize: string;
    };
    wizard: {
      btn: string;
      q1: string;
      q2: string;
      q3: string;
      opt_copy: string;
      opt_code: string;
      opt_mail: string;
      opt_event: string;
    };
    cheatsheet: { title: string; btn: string };
    tabs: { prompt: string; chat: string };
    chat_placeholder: string;
  };
  examples: {
    cases: Array<{
      cat: string;
      title: string;
      bad: string;
      good: string;
    }>;
    logic_cases: Array<{
      goal: string;
      context: string;
      output: string;
    }>;
  };
}