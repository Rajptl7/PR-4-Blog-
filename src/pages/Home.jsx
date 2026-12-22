import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import BlogCard from "../components/BlogCard";
import { getPosts } from "../redux/postsSlice";

function Home() {
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.posts.list);

  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("All");

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  const tags = ["All", ...new Set(posts.flatMap((post) => post.tags || []))];

  const filteredPosts = posts.filter((post) => {
    const matchTitle = post.title.toLowerCase().includes(search.toLowerCase());
    const matchTag = tag === "All" || (post.tags || []).includes(tag);

    return matchTitle && matchTag;
  });

  return (
    <div>
      <div className="home-banner">
        <h1>Share what you have learned.</h1>
        <p>Read stories and share your ideas with the world.</p>
      </div>

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mt-5 mb-3">
        <h2>Latest Blogs</h2>

        <input
          className="form-control search-box"
          placeholder="Search blog title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mb-4">
        {tags.map((item) => (
          <button
            key={item}
            className={
              tag === item
                ? "btn btn-dark btn-sm me-2"
                : "btn btn-outline-dark btn-sm me-2"
            }
            onClick={() => setTag(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="row g-4">
        {filteredPosts.map((post) => (
          <div className="col-md-6" key={post.id}>
            <BlogCard post={post} />
          </div>
        ))}
      </div>

      {filteredPosts.length === 0 && <p>No blogs found.</p>}
    </div>
  );
}

export default Home;
