import React from "react";
import { Link } from "react-router-dom";

function BlogCard({ post }) {
  return (
    <div className='card h-100 blog-card'>
      <div className='card-body'>
        <h4 className='card-title'>{post.title}</h4>

        <p className='card-text'>{post.content.slice(0, 130)}...</p>
      </div>
    </div>
  );
}

export default BlogCard;
