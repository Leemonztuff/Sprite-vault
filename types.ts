
export interface SpriteAsset {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export interface ForgeState {
  baseSprite: string | null;
  history: SpriteAsset[];
  isGenerating: boolean;
  error: string | null;
}

export enum OutfitCategory {
  FANTASY = 'A) Fantasía RPG',
  MODERN = 'B) Moderno',
  SCIFI = 'C) Sci-Fi',
  NSFW = 'D) NSFW',
  MIXED = 'E) Mixto',
  OTHER = 'F) Otro'
}

export enum ForgeMode {
  DRAFT = 'Draft',
  MASTER = 'Master'
}
