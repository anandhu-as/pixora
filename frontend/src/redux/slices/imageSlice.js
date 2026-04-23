import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const generateImageThunk = createAsyncThunk(
  'image/generateImage',
  async ({ prompt, style, quality }, { rejectWithValue }) => {
    try {
      const trimmedPrompt = prompt.trim();
      const response = await axios.post(`${API_BASE_URL}/generate`, {
        prompt: trimmedPrompt,
        style,
      });
      return { url: response.data.image, prompt: `${trimmedPrompt} (${quality})` };
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        return rejectWithValue(err.response.data.error);
      }
      if (err.code === 'ERR_NETWORK') {
        return rejectWithValue('Cannot reach server. Start backend on http://localhost:5000 and try again.');
      }
      return rejectWithValue('Failed to generate image. Please try again.');
    }
  }
);

const initialState = {
  loading: false,
  image: null,
  error: '',
  gallery: [],
};

const imageSlice = createSlice({
  name: 'image',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(generateImageThunk.pending, (state) => {
        state.loading = true;
        state.error = '';
        state.image = null;
      })
      .addCase(generateImageThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.image = action.payload.url;
        state.gallery.unshift(action.payload);
      })
      .addCase(generateImageThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to generate image.';
      });
  },
});

export default imageSlice.reducer;
