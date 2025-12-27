
export interface Character {
  id: string;
  name: string;
  baseSpriteUrl: string;
  createdAt: number;
}

export interface SpriteVersion {
  id: string;
  characterId: string;
  parentVersionId: string | null;
  url: string;
  prompt: string;
  mode: string;
  contourHash: string;
  createdAt: number;
}

export interface Palette {
  id: string;
  characterId: string;
  colors: string[]; // Hex codes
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
