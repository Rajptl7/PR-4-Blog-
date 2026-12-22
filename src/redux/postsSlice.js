
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const getPosts = createAsyncThunk("posts/getPosts", async () => {
  const response = await fetch("http://localhost:3001/posts");
  return response.json();
});

export const savePost = createAsyncThunk("posts/savePost", async (post) => {
  const response = await fetch("http://localhost:3001/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(post)
  });

  return response.json();
});

export const editPost = createAsyncThunk("posts/editPost", async (post) => {
  const response = await fetch("http://localhost:3001/posts/" + post.id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(post)
  });

  return response.json();
});

export const removePost = createAsyncThunk("posts/removePost", async (id) => {
  await fetch("http://localhost:3001/posts/" + id, {
    method: "DELETE"
  });

  return id;
});

export const likePost = createAsyncThunk("posts/likePost", async (post) => {
  const response = await fetch("http://localhost:3001/posts/" + post.id, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      likes: post.likes
    })
  });

  return response.json();
});

const postsSlice = createSlice({
  name: "posts",

  initialState: {
    list: []
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getPosts.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(savePost.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(editPost.fulfilled, (state, action) => {
        const index = state.list.findIndex(
          (post) => post.id === action.payload.id
        );

        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(removePost.fulfilled, (state, action) => {
        state.list = state.list.filter(
          (post) => post.id !== action.payload
        );
      })
      .addCase(likePost.fulfilled, (state, action) => {
        const index = state.list.findIndex(
          (post) => post.id === action.payload.id
        );

        if (index !== -1) {
          state.list[index] = action.payload;
        }
      });
  }
});

export default postsSlice.reducer;
