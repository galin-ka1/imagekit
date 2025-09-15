import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface ImageState {
    url: string | null;
    status: 'idle' | 'uploading' | 'success' | 'error';
    error: string | null;
}

const initialState: ImageState = {
    url: null,
    status: 'idle',
    error: null,
};

const imageSlice = createSlice({
    name: 'image',
    initialState,
    reducers: {
        setImageUrl(state, action: PayloadAction<string>) {
            state.url = action.payload;
            state.status = 'success';
            state.error = null;
        },
        setUploading(state) {
            state.status = 'uploading';
        },
        setUploadError(state, action: PayloadAction<string>) {
            state.status = 'error';
            state.error = action.payload;
        },
    },
});

export const { setImageUrl, setUploading, setUploadError } = imageSlice.actions;
export default imageSlice.reducer;
