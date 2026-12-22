
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { editPost, getPosts, savePost } from "../redux/postsSlice";

function WriteBlog() {
  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const posts = useSelector((state) => state.posts.list);
  const post = posts.find((item) => String(item.id) === String(id));

  const [authorName, setAuthorName] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  useEffect(() => {
    if (post) {
      setAuthorName(post.authorName || "");
      setTitle(post.title || "");
      setContent(post.content || "");
      setTags((post.tags || []).join(", "));
    }
  }, [post]);

  async function handleSubmit(e) {
    e.preventDefault();

    const newPost = {
      id: id || String(Date.now()),
      authorName: authorName,
      title: title,
      content: content,
      tags: tags.split(",").map((item) => item.trim()).filter((item) => item !== ""),
      createdAt: post ? post.createdAt : new Date().toLocaleDateString(),
      likes: post ? post.likes || 0 : 0
    };

    if (id) {
      await dispatch(editPost(newPost));
    } else {
      await dispatch(savePost(newPost));
    }

    navigate("/");
  }

  return (
    <div className="container mt-4">
      <h2>{id ? "Edit Blog" : "Write a Blog"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          placeholder="Your Name"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          required
        />

        <input
          className="form-control mb-3"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="form-control mb-3"
          rows="10"
          placeholder="Write your blog here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button className="btn btn-dark">
          {id ? "Update Blog" : "Publish Blog"}
        </button>
      </form>
    </div>
  );
}

export default WriteBlog;
