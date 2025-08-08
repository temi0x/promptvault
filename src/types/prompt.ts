export interface Prompt {
  id: string;
  title: string;
  prompt: string;
  model: string;
  tags: string[];
  author: string;
  timestamp: string;
  cid?: string;
}

export interface StoredPrompt extends Prompt {
  cid: string;
}

export type ModelType = 'gpt-4' | 'gpt-3.5-turbo' | 'claude-3' | 'stable-diffusion' | 'other';

export const MODEL_OPTIONS: ModelType[] = [
  'gpt-4',
  'gpt-3.5-turbo', 
  'claude-3',
  'stable-diffusion',
  'other'
];