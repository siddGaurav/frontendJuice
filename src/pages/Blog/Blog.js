import React from "react";
import "./Blog.css";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      category: "HEALTH",
      icon: "🍊",
      title: "10 Health Benefits of Fresh Orange Juice",
      date: "March 15, 2024",
      excerpt:
        "Discover the amazing health benefits of starting your day with fresh orange juice and why it can be a great addition to your daily routine.",
    },
    {
      id: 2,
      category: "FRESHNESS",
      icon: "🌿",
      title: "Why Choose Fresh Over Packaged Juices",
      date: "March 10, 2024",
      excerpt:
        "Learn why fresh-squeezed juices are a better choice and what makes them different from packaged alternatives.",
    },
    {
      id: 3,
      category: "JUICING",
      icon: "🍎",
      title: "The Best Fruits for Juicing",
      date: "March 5, 2024",
      excerpt:
        "Explore the top fruits that make nutritious, refreshing and delicious juices for your everyday lifestyle.",
    },
  ];

  return (
    <div className="blog-page">

      {/* Background decoration */}

      <div className="blog-orb blog-orb-one"></div>
      <div className="blog-orb blog-orb-two"></div>

      <div className="blog-container">

        {/* Header */}

        <div className="blog-header">

          <span className="blog-label">
            🍊 FRESH JUICE JOURNAL
          </span>

          <h1 className="blog-title">
            Fresh Ideas.
            <span> Healthy Life.</span>
          </h1>

          <p className="blog-subtitle">
            Tips, recipes, nutrition insights and everything
            you need to know about fresh juices.
          </p>

        </div>


        {/* Blog Cards */}

        <div className="blog-posts">

          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="blog-post"
            >

              {/* Card top */}

              <div className="post-visual">

                <div className="post-icon">
                  {post.icon}
                </div>

                <span className="post-category">
                  {post.category}
                </span>

              </div>


              {/* Content */}

              <div className="post-content">

                <div className="post-date">
                  <span>◷</span>
                  {post.date}
                </div>

                <h2 className="post-title">
                  {post.title}
                </h2>

                <p className="post-excerpt">
                  {post.excerpt}
                </p>


                <button className="read-more-btn">
                  <span>
                    Read More
                  </span>

                  <b>
                    →
                  </b>
                </button>

              </div>

            </article>
          ))}

        </div>


        {/* Bottom section */}

        <div className="blog-bottom">

          <div className="blog-bottom-icon">
            🥝
          </div>

          <div>
            <h3>
              Stay Fresh, Stay Healthy
            </h3>

            <p>
              Discover more ways to make fresh juice
              a part of your everyday life.
            </p>
          </div>

          <div className="blog-fruits">
            🍊 🍋 🍎
          </div>

        </div>

      </div>
    </div>
  );
};

export default Blog;