
import { Character, SpriteVersion, Palette } from '../types';

const DB_NAME = 'SpriteForgeCloud';
const DB_VERSION = 2;

export class StorageService {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = request.result;
        if (!db.objectStoreNames.contains('characters')) {
          db.createObjectStore('characters', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('versions')) {
          const versionStore = db.createObjectStore('versions', { keyPath: 'id' });
          versionStore.createIndex('characterId', 'characterId', { unique: false });
        }
        if (!db.objectStoreNames.contains('palettes')) {
          db.createObjectStore('palettes', { keyPath: 'id' });
        }
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onerror = () => reject(request.error);
    });
  }

  async saveCharacter(character: Character): Promise<void> {
    return this.perform('characters', 'readwrite', (store) => store.put(character));
  }

  async getCharacters(): Promise<Character[]> {
    return this.perform('characters', 'readonly', (store) => store.getAll());
  }

  async saveVersion(version: SpriteVersion): Promise<void> {
    return this.perform('versions', 'readwrite', (store) => store.put(version));
  }

  async getVersionsByCharacter(characterId: string): Promise<SpriteVersion[]> {
    return new Promise((resolve, reject) => {
      if (!this.db) return reject('DB not initialized');
      const transaction = this.db.transaction('versions', 'readonly');
      const store = transaction.objectStore('versions');
      const index = store.index('characterId');
      const request = index.getAll(characterId);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  private async perform<T>(storeName: string, mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest): Promise<T> {
    return new Promise((resolve, reject) => {
      if (!this.db) return reject('DB not initialized');
      const transaction = this.db.transaction(storeName, mode);
      const store = transaction.objectStore(storeName);
      const request = action(store);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
}

export const storage = new StorageService();
