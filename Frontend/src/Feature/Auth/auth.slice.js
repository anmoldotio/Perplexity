import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    err: null,
  },

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },

    setLoading: (state, action) => {
      state.user = action.payload;
    },

    setError: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const { setError, setLoading, setUser } = authSlice;

export default authSlice.reducer;
