import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ILoginState {
  email: string | null;
  isLoggedIn: boolean;
  loading: boolean;
}

const initialState: ILoginState = {
  email: null,
  isLoggedIn: false,
  loading: true,
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
      state.isLoggedIn = true;
      state.loading = false;
    },

    logout: (state) => {
      state.email = null;
      state.isLoggedIn = false;
      state.loading = false;
    },

    setAuthFromStorage: (
      state,
      action: PayloadAction<{ email: string | null }>
    ) => {
      state.email = action.payload.email;
      state.isLoggedIn = !!action.payload.email;
      state.loading = false;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const {
  loginSuccess,
  logout,
  setAuthFromStorage,
  setLoading,
} = loginSlice.actions;

export default loginSlice.reducer;
