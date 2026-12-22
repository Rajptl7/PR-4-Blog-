
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const getComments = createAsyncThunk(
  "comments/getComments",
  async (postId) => {
    const response = await fetch(
      "http://localhost:3001/comments?postId=" + postId
    );

    return response.json();
  }
);

export const saveComment = createAsyncThunk(
  "comments/saveComment",
  async (comment) => {
    const response = await fetch("http://localhost:3001/comments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(comment)
    });

    return response.json();
  }
);

const commentsSlice = createSlice({
  name: "comments",

  initialState: {
    list: []
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getComments.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(saveComment.fulfilled, (state, action) => {
        state.list.push(action.payload);
      });
  }
});

export default commentsSlice.reducer;
