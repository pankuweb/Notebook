import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ITodo {
  id: string;
  title: string;
  completed: boolean;
}

export interface ITodoState {
  tasks: ITodo[];
}

const initialState: ITodoState = {
  tasks: [],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<ITodo>) => {
      state.tasks.push(action.payload);
    },

    editTask: (state, action) => {
      const { id, title } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) task.title = title;
    },

    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(
        task => task.id !== action.payload
      );
    },

    toggleTask: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },

    setTasks: (state, action: PayloadAction<ITodo[]>) => {
      state.tasks = action.payload;
    },

    clearTasks: (state) => {
      state.tasks = [];
    },
  },
});

export const {
  addTask,
  deleteTask,
  toggleTask,
  setTasks,
  editTask,
  clearTasks,
} = todoSlice.actions;

export default todoSlice.reducer;