import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  identifier: string | null;
}

const initialState: AuthState = { identifier: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.identifier = action.payload;
    },
    logout: state => {
      state.identifier = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
