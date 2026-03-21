/**
 * @deprecated This file is deprecated as of December 3, 2025
 * 
 * DO-178B COMPLIANCE: State management consolidation
 * All layout state has been moved to the main FMS store (src/state/store.ts)
 * to maintain single source of truth and improve traceability.
 * 
 * MIGRATION GUIDE:
 * - Replace: import { useLayoutStore } from '@/state/layoutStore'
 * - With: import { useFMSStore } from '@/state/store'
 * 
 * - Replace: const { currentMode, setInterfaceMode } = useLayoutStore()
 * - With: const { layoutState, setInterfaceMode } = useFMSStore()
 * 
 * - Access: layoutState.currentMode instead of currentMode
 * - Access: layoutState.customLayouts instead of customLayouts
 * - Access: layoutState.splitViewContent instead of splitViewContent
 * 
 * This file will be removed in a future release.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Re-export types from main store for backward compatibility
export type { InterfaceMode, CustomLayout } from './store';

interface LayoutStore {
  currentMode: 'full' | 'mcdu-focus' | 'instruments' | 'pedestal' | 'overhead' | 'split' | 'custom';
  customLayouts: any[];
  splitViewContent: 'mcdu' | 'checklist' | 'flight-plan' | 'system-status';

  setInterfaceMode: (mode: any) => void;
  saveCustomLayout: (layout: any) => void;
  loadCustomLayout: (id: string) => any | undefined;
  deleteCustomLayout: (id: string) => void;
  setSplitViewContent: (content: 'mcdu' | 'checklist' | 'flight-plan' | 'system-status') => void;
}

/**
 * @deprecated Use useFMSStore from '@/state/store' instead
 * This is maintained for backward compatibility only
 */
export const useLayoutStore = create<LayoutStore>()(
  persist(
    (set, get) => ({
      currentMode: 'full',
      customLayouts: [],
      splitViewContent: 'mcdu',

      setInterfaceMode: (mode) => {
        console.warn('[DEPRECATED] useLayoutStore.setInterfaceMode - Use useFMSStore instead');
        set({ currentMode: mode });
      },

      saveCustomLayout: (layout) => {
        console.warn('[DEPRECATED] useLayoutStore.saveCustomLayout - Use useFMSStore instead');
        set((state) => {
          const existing = state.customLayouts.findIndex(l => l.id === layout.id);
          if (existing >= 0) {
            const updated = [...state.customLayouts];
            updated[existing] = layout;
            return { customLayouts: updated.slice(0, 3) };
          }
          return { customLayouts: [...state.customLayouts, layout].slice(0, 3) };
        });
      },

      loadCustomLayout: (id) => {
        console.warn('[DEPRECATED] useLayoutStore.loadCustomLayout - Use useFMSStore instead');
        return get().customLayouts.find(l => l.id === id);
      },

      deleteCustomLayout: (id) => {
        console.warn('[DEPRECATED] useLayoutStore.deleteCustomLayout - Use useFMSStore instead');
        set((state) => ({
          customLayouts: state.customLayouts.filter(l => l.id !== id)
        }));
      },

      setSplitViewContent: (content) => {
        console.warn('[DEPRECATED] useLayoutStore.setSplitViewContent - Use useFMSStore instead');
        set({ splitViewContent: content });
      },
    }),
    {
      name: 'fms_interface_mode',
    }
  )
);
