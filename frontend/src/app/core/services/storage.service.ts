import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  
  constructor() {}

  // Simple localStorage methods for compatibility
  setItem(key: string, value: any): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  getItem(key: string): any {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  }

  // Advanced collection-based methods
  async save<T>(collection: string, id: string, data: T): Promise<void> {
    try {
      const key = `${collection}_${id}`;
      const serializedData = JSON.stringify(data);
      localStorage.setItem(key, serializedData);
    } catch (error) {
      console.error('Error saving to storage:', error);
      throw error;
    }
  }

  async get<T>(collection: string, id: string): Promise<T | null> {
    try {
      const key = `${collection}_${id}`;
      const serializedData = localStorage.getItem(key);
      
      if (!serializedData) {
        return null;
      }
      
      return JSON.parse(serializedData) as T;
    } catch (error) {
      console.error('Error getting from storage:', error);
      return null;
    }
  }

  async getAll<T>(collection: string): Promise<T[]> {
    try {
      const items: T[] = [];
      const prefix = `${collection}_`;
      
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix)) {
          const serializedData = localStorage.getItem(key);
          if (serializedData) {
            try {
              const item = JSON.parse(serializedData) as T;
              items.push(item);
            } catch (parseError) {
              console.warn(`Error parsing item with key ${key}:`, parseError);
            }
          }
        }
      }
      
      return items;
    } catch (error) {
      console.error('Error getting all from storage:', error);
      return [];
    }
  }

  async delete(collection: string, id: string): Promise<void> {
    try {
      const key = `${collection}_${id}`;
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error deleting from storage:', error);
      throw error;
    }
  }

  async deleteAll(collection: string): Promise<void> {
    try {
      const prefix = `${collection}_`;
      const keysToDelete: string[] = [];
      
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix)) {
          keysToDelete.push(key);
        }
      }
      
      keysToDelete.forEach(key => localStorage.removeItem(key));
    } catch (error) {
      console.error('Error deleting all from storage:', error);
      throw error;
    }
  }

  async exists(collection: string, id: string): Promise<boolean> {
    try {
      const key = `${collection}_${id}`;
      return localStorage.getItem(key) !== null;
    } catch (error) {
      console.error('Error checking existence in storage:', error);
      return false;
    }
  }

  async count(collection: string): Promise<number> {
    try {
      const items = await this.getAll(collection);
      return items.length;
    } catch (error) {
      console.error('Error counting items in storage:', error);
      return 0;
    }
  }

  async clear(): Promise<void> {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }

  async search<T>(collection: string, predicate: (item: T) => boolean): Promise<T[]> {
    try {
      const allItems = await this.getAll<T>(collection);
      return allItems.filter(predicate);
    } catch (error) {
      console.error('Error searching in storage:', error);
      return [];
    }
  }

  async update<T>(collection: string, id: string, updates: Partial<T>): Promise<void> {
    try {
      const existingItem = await this.get<T>(collection, id);
      if (!existingItem) {
        throw new Error(`Item with id ${id} not found in collection ${collection}`);
      }
      
      const updatedItem = { ...existingItem, ...updates };
      await this.save(collection, id, updatedItem);
    } catch (error) {
      console.error('Error updating item in storage:', error);
      throw error;
    }
  }
}