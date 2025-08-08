import Dexie, { Table } from 'dexie';
import { StoredPrompt } from '@/types/prompt';

export class PromptDatabase extends Dexie {
  prompts!: Table<StoredPrompt>;

  constructor() {
    super('PromptVaultDB');
    this.version(1).stores({
      prompts: '++id, title, cid, timestamp, tags'
    });
  }
}

export const db = new PromptDatabase();