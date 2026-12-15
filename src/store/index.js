import { configureStore } from '@reduxjs/toolkit';

import usuarioReducer from './usuarioSlice';

export const store = configureStore({
  reducer: {
    usuario: usuarioReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
