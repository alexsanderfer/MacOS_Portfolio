import {create} from "zustand";
import {persist} from "zustand/middleware";
import {immer} from "zustand/middleware/immer";
import {INITIAL_Z_INDEX, WINDOW_CONFIG} from "#constants/index.js";

const useWindowStore = create(
    persist(
        immer((set) => ({
            windows: WINDOW_CONFIG,
            nextZIndex: INITIAL_Z_INDEX + 1,

            openWindow: (windowKey, data = null) =>
                set((state) => {
                    const win = state.windows[windowKey];
                    if (!win) return;
                    win.isOpen = true;
                    win.zIndex = state.nextZIndex;
                    win.data = data ?? win.data
                    state.nextZIndex++
                }),

            closeWindow: (windowKey) =>
                set((state) => {
                    const win = state.windows[windowKey];
                    if (!win) return;
                    win.isOpen = false;
                    win.zIndex = INITIAL_Z_INDEX;
                    win.data = null
                }),

            closeAll: () =>
                set((state) => {
                    Object.keys(state.windows).forEach((key) => {
                        state.windows[key].isOpen = false;
                        state.windows[key].zIndex = INITIAL_Z_INDEX;
                        state.windows[key].data = null;
                    });
                    state.nextZIndex = INITIAL_Z_INDEX + 1;
                }),

            focusWindow: (windowKey) =>
                set((state) => {
                    const win = state.windows[windowKey];
                    if (!win) return;
                    win.zIndex = state.nextZIndex++;
                }),
        })),
        {
            name: 'window-storage',
        }
    )
)

export default useWindowStore;
