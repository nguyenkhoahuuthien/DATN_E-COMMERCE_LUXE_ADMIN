// app/redux/store.ts
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storage from "redux-persist/lib/storage";
import authReducer from "./authSlice";

// Migration function để handle state structure changes
const migrations = {
  0: (state: any) => {
    // Migrate from old structure to new structure
    return state;
  },
  1: (state: any) => {
    // Đảm bảo auth.login structure tồn tại
    if (state?.auth && !state.auth.login) {
      state.auth = {
        login: {
          currentUser: state.auth.currentUser || null,
          isLoading: false,
          error: null,
        },
        register: {
          isLoading: false,
          error: null,
        },
      };
    }
    return state;
  },
};

// Cấu hình persist với migration
const persistConfig = {
  key: "root",
  version: 1,
  storage,
  whitelist: ["auth"],
  migrate: (state: any, currentVersion: number) => {
    try {
      if (!state) return undefined;
      
      // Apply migrations từ version cũ đến version hiện tại
      let migratedState = state;
      for (let i = state._persist?.version || 0; i < currentVersion; i++) {
        if (migrations[i as keyof typeof migrations]) {
          migratedState = migrations[i as keyof typeof migrations](migratedState);
        }
      }
      
      return migratedState;
    } catch (error) {
      console.error('Migration error:', error);
      // Nếu migration fail, return undefined để sử dụng initial state
      return undefined;
    }
  },
};

// Combine reducers
const rootReducer = combineReducers({
  auth: authReducer,
});

// Error handling reducer wrapper
const errorHandlingReducer = (state: any, action: any) => {
  try {
    return rootReducer(state, action);
  } catch (error) {
    console.error('Reducer error:', error);
    // Nếu có lỗi, return state hiện tại
    return state || undefined;
  }
};

// Tạo persisted reducer
const persistedReducer = persistReducer(persistConfig, errorHandlingReducer);

// Cấu hình store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  devTools: process.env.NODE_ENV !== "production",
});

// Tạo persistor
export const persistor = persistStore(store);

// Export types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Utility functions
export const clearPersistedData = () => {
  try {
    persistor.purge();
    localStorage.removeItem("persist:root");
    console.log('Persisted data cleared successfully');
  } catch (error) {
    console.error('Error clearing persisted data:', error);
  }
};

// Debug function để check state structure
export const debugState = () => {
  const state = store.getState();
  console.log('Current state structure:', state);
  return state;
};