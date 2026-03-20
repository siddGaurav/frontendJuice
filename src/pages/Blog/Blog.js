import React from 'react';
import './Blog.css';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: '10 Health Benefits of Fresh Orange Juice',
      date: 'March 15, 2024',
      excerpt: 'Discover the amazing health benefits of starting your day with fresh orange juice...'
    },
    {
      id: 2,
      title: 'Why Choose Fresh Over Packaged Juices',
      date: 'March 10, 2024',
      excerpt: 'Learn why fresh-squeezed juices are superior to packaged alternatives...'
    },
    {
      id: 3,
      title: 'The Best Fruits for Juicing',
      date: 'March 5, 2024',
      excerpt: 'Explore the top fruits that make the most nutritious and delicious juices...'
    }
  ];

  return (
    <div className="blog-page">
      <div className="blog-container">
        <h1 className="blog-title">Our Blog</h1>
        <p className="blog-subtitle">Tips, recipes, and health insights about fresh juices</p>
        
        <div className="blog-posts">
          {blogPosts.map(post => (
            <article key={post.id} className="blog-post">
              <h2 className="post-title">{post.title}</h2>
              <p className="post-date">{post.date}</p>
              <p className="post-excerpt">{post.excerpt}</p>
              <button className="read-more-btn">Read More</button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
