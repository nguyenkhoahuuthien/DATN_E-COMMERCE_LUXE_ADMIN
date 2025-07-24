// app/redux/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { INguoiDung } from "@/interface/INguoiDung";

interface AuthState {
  login: {
    currentUser: INguoiDung | null;
    isLoading: boolean;
    error: string | null;
  };
  register: {
    isLoading: boolean;
    error: string | null;
  };
}

const initialState: AuthState = {
  login: {
    currentUser: null,
    isLoading: false,
    error: null,
  },
  register: {
    isLoading: false,
    error: null,
  },
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Login actions
    loginStart: (state) => {
      state.login.isLoading = true;
      state.login.error = null;
    },
    loginSuccess: (state, action: PayloadAction<INguoiDung>) => {
      state.login.isLoading = false;
      state.login.currentUser = action.payload;
      state.login.error = null;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.login.isLoading = false;
      state.login.currentUser = null;
      state.login.error = action.payload;
    },

    // Logout actions
    logoutStart: (state) => {
      state.login.isLoading = true;
      state.login.error = null;
    },
    logoutSuccess: (state) => {
      state.login.isLoading = false;
      state.login.currentUser = null;
      state.login.error = null;
    },
    logoutFailure: (state, action: PayloadAction<string>) => {
      state.login.isLoading = false;
      state.login.error = action.payload;
    },

    // Register actions
    registerStart: (state) => {
      state.register.isLoading = true;
      state.register.error = null;
    },
    registerSuccess: (state) => {
      state.register.isLoading = false;
      state.register.error = null;
    },
    registerFailure: (state, action: PayloadAction<string>) => {
      state.register.isLoading = false;
      state.register.error = action.payload;
    },

    // Clear errors
    clearError: (state) => {
      state.login.error = null;
      state.register.error = null;
    },

    // Update user
    updateUser: (state, action: PayloadAction<Partial<INguoiDung>>) => {
      if (state.login.currentUser) {
        state.login.currentUser = {
          ...state.login.currentUser,
          ...action.payload,
        };
      }
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  registerStart,
  registerSuccess,
  registerFailure,
  clearError,
  updateUser,
} = authSlice.actions;

export default authSlice.reducer;