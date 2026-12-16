import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';
export type PlanningMethod = 'mgnify' | 'manual';
export type CopyStatus = 'idle' | 'copied' | 'error';

interface UiState {
  isMobileNavOpen: boolean;
  theme: ThemeMode;
  activeStageId: number;
  planningMethod: PlanningMethod;
  copiedPromptId: string | null;
  copyStatus: CopyStatus;
}

function resolveInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

const initialState: UiState = {
  isMobileNavOpen: false,
  theme: resolveInitialTheme(),
  activeStageId: 1,
  planningMethod: 'mgnify',
  copiedPromptId: null,
  copyStatus: 'idle',
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMobileNav: (state) => {
      state.isMobileNavOpen = !state.isMobileNavOpen;
    },
    setMobileNav: (state, action: PayloadAction<boolean>) => {
      state.isMobileNavOpen = action.payload;
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setActiveStageId: (state, action: PayloadAction<number>) => {
      state.activeStageId = action.payload;
    },
    setPlanningMethod: (state, action: PayloadAction<PlanningMethod>) => {
      state.planningMethod = action.payload;
    },
    setPromptCopyFeedback: (
      state,
      action: PayloadAction<{ id: string | null; status: CopyStatus }>
    ) => {
      state.copiedPromptId = action.payload.id;
      state.copyStatus = action.payload.status;
    },
  },
});

export const {
  toggleMobileNav,
  setMobileNav,
  setTheme,
  toggleTheme,
  setActiveStageId,
  setPlanningMethod,
  setPromptCopyFeedback,
} = uiSlice.actions;

export default uiSlice.reducer;
