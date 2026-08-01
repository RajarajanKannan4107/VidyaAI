import { Injectable } from '@nitrostack/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import WebSocket from 'ws';

/**
 * Supabase Service
 * 
 * Lazy-loads the Supabase client with WebSocket polyfill for Node.js 22+ compatibility.
 * Handles missing credentials gracefully.
 */
@Injectable()
export class SupabaseService {
  private static instance: SupabaseClient | null = null;
  private static initialized = false;

  /**
   * Get or create the Supabase client
   * Uses lazy initialization to avoid WebSocket errors at startup
   */
  static getClient(): SupabaseClient | null {
    if (this.initialized) {
      return this.instance;
    }

    this.initialized = true;

    // Check if credentials are available
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
      return null;
    }

    // Validate URL format
    if (!process.env.SUPABASE_URL.startsWith('http')) {
      return null;
    }

    try {
      // Create client with WebSocket polyfill for Node.js
      // In Node.js environment, provide ws module as WebSocket implementation
      const clientOptions: any = {
        realtime: {
          transport: 'websockets',
        },
      };

      // Add WebSocket polyfill for Node.js (not browser)
      if (typeof globalThis !== 'undefined' && !globalThis.WebSocket) {
        clientOptions.global = {
          WebSocket: WebSocket,
        };
      }

      this.instance = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_ANON_KEY,
        clientOptions
      );

      return this.instance;
    } catch (error) {
      // Supabase initialization failed, return null
      // Tools will use mock data as fallback
      return null;
    }
  }

  /**
   * Check if Supabase is available
   */
  static isAvailable(): boolean {
    return this.getClient() !== null;
  }
}
