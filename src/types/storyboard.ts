export type StoryboardId = 'sb1' | 'sb2' | 'sb3' | 'sb4' | 'sb5' | 'sb6';

export interface SceneSpec {
  number: number;
  start: number;
  end: number;
  timeRange: string;
  title: string;
  visual: string;
  onScreenText: string;
  narration: string;
  animation: string;
}

export interface ColorKeyItem {
  label: string;
  color: string;
  meaning: string;
}

export interface PausePromptSpec {
  afterScene: number;
  atSecond: number;
  question: string;
  note?: string;
}

export interface StoryboardSpec {
  id: StoryboardId;
  number: number;
  shortTitle: string;
  title: string;
  forDeck: string;
  placement: string;
  duration: number;
  style: string;
  learningGoal: string;
  accentColor: string;
  previewTime: number;
  scenes: SceneSpec[];
  fullNarration: string;
  aiPrompt: string;
  colorKey: ColorKeyItem[];
  productionNotes: string[];
  pausePrompt?: PausePromptSpec;
}

export interface RenderOptions {
  showLabels: boolean;
  showSubtitles: boolean;
  showSceneBadge: boolean;
}

export interface ExportQuality {
  id: '720p' | '1080p';
  label: string;
  width: number;
  height: number;
  bitrate: number;
}
