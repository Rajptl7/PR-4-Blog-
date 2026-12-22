
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getComments, saveComment } from "../redux/commentsSlice";
import { getPosts, likePost } from "../redux/postsSlice";

function BlogDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const post = useSelector((state) =>
    state.posts.list.find((item) => item.id === id)
  );

  const comments = useSelector((state) => state.comments.list);
  const user = useSelector((state) => state.auth.user);

  const [comment, setComment] = useState("");

  useEffect(() => {
    dispatch(getPosts());
    dispatch(getComments(id));
  }, [dispatch, id]);

  function handleLike() {
    if (!user) return;

    let likes = post.likes || [];

    if (likes.includes(user.id)) {
      likes = likes.filter((item) => item !== user.id);
    } else {
      likes = [...likes, user.id];
    }

    dispatch(likePost({ ...post, likes: likes }));
  }

  async function addNewComment(e) {
    e.preventDefault();

    await dispatch(
      saveComment({
        id: String(Date.now()),
        postId: id,
        userId: user.id,
        userName: user.name,
        text: comment,
        createdAt: new Date().toLocaleDateString()
      })
    );

    setComment("");
  }

  if (!post) {
    return <p className="mt-5">Loading blog...</p>;
  }

  return (
    <div className="detail-page">
      <Link to="/">← Back to Home</Link>

      <h1 className="mt-4">{post.title}</h1>

      <p className="text-muted">
        {post.authorName} · {post.createdAt}
      </p>

      <div className="my-4">
        {(post.tags || []).map((tag) => (
          <span
            className="badge bg-light text-dark me-2"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="blog-content">{post.content}</p>

      <button
        className="btn btn-outline-danger mb-4"
        onClick={handleLike}
      >
        Like · {(post.likes || []).length}
      </button>

      {!user && (
        <p className="small text-muted">
          Login to like this blog.
        </p>
      )}

      <hr />

      <h3>Comments</h3>

      {user ? (
        <form onSubmit={addNewComment}>
          <textarea
            className="form-control mb-2"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment"
            required
          />

          <button className="btn btn-dark btn-sm">
            Add Comment
          </button>
        </form>
      ) : (
        <p>
          <Link to="/login">Login</Link> to comment.
        </p>
      )}

      {comments.map((item) => (
        <div className="border-bottom py-3" key={item.id}>
          <strong>{item.userName}</strong>
          <p className="mb-0">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export default BlogDetail;
