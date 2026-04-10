import {create} from "zustand";

const useThemeStore = create((set) => ({
  theme: localStorage.getItem("theme") || "light", // Default to 'light' theme if not set
  setTheme: (newTheme) => {
    localStorage.setItem("theme", newTheme);
    set({ theme: newTheme });
  },
}));
export default useThemeStore;