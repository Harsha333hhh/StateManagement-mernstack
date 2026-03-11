import { create } from 'zustand';

export const useStore = create((set) => ({
  x: 10,
  y: 20,
  user: {
    name: 'john',
    age: 21,
  },
  incrementX: () => set((state) => ({ x: state.x + 1 })),
  decrementX: () => set((state) => ({ x: state.x - 1 })),
  incrementY: () => set((state) => ({ y: state.y + 1 })),
  decrementY: () => set((state) => ({ y: state.y - 1 })),
  updateUser: () =>
    set((state) => ({
      user: { ...state.user, age: state.user.age + 1 },
    })),
}));