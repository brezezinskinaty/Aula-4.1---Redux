import { createSlice } from '@reduxjs/toolkit';

const usuarioSlice = createSlice({
  name: 'usuario',
  initialState: { dados: null },
  reducers: {
    setUsuario: (state, action) => {
      state.dados = action.payload;
    },
  },
});

export const { setUsuario } = usuarioSlice.actions;
export default usuarioSlice.reducer;
