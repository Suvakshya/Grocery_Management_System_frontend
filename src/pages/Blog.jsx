// Blog.jsx
import { Link } from "react-router-dom";
import { useState } from "react";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "Shopping Tips", "Product Reviews", "Company News", "Lifestyle", "Tech"];

  const posts = [
    {
      id: 1,
      title: "10 Tips for Smart Online Shopping",
      excerpt: "Learn how to save money and shop smarter with these proven strategies...",
      author: "Sarah Johnson",
      date: "March 12, 2024",
      category: "Shopping Tips",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Top 5 Products Under $50",
      excerpt: "Discover amazing products that won't break the bank. Great gifts and everyday essentials...",
      author: "Mike Chen",
      date: "March 8, 2024",
      category: "Product Reviews",
      image: "https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=400",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "How We're Making Shopping More Sustainable",
      excerpt: "Our commitment to eco-friendly practices and reducing environmental impact...",
      author: "Emma Watson",
      date: "March 1, 2024",
      category: "Company News",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Seasonal Fashion Trends to Watch",
      excerpt: "Stay ahead of the curve with these must-have fashion items for the season...",
      author: "Lisa Taylor",
      date: "February 25, 2024",
      category: "Lifestyle",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400",
      readTime: "7 min read"
    },
    {
      id: 5,
      title: "The Future of E-Commerce Technology",
      excerpt: "Exploring AI, AR, and other technologies shaping the future of online shopping...",
      author: "David Kim",
      date: "February 20, 2024",
      category: "Tech",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400",
      readTime: "8 min read"
    },
    {
      id: 6,
      title: "Gift Guide for Every Occasion",
      excerpt: "Never struggle with gift ideas again. Our comprehensive guide has you covered...",
      author: "Jessica Lee",
      date: "February 15, 2024",
      category: "Shopping Tips",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400",
      readTime: "5 min read"
    },
  ];

  const filteredPosts = selectedCategory === "all"
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="mt-16 px-4 max-w-6xl mx-auto py-12">
      <p className="text-sm text-gray-600 mb-8">
        <Link to="/" className="hover:text-indigo-500">Home</Link> / 
        <span className="text-indigo-500"> Blog</span>
      </p>

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Blog</h1>
        <div className="w-24 h-1 bg-indigo-500 rounded-full mx-auto"></div>
        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
          Insights, tips, and stories from our team. Stay updated with the latest trends and news.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center gap-2 flex-wrap mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full capitalize transition ${
              selectedCategory === cat
                ? "bg-indigo-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Post */}
      <div className="mb-12 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="flex-1 p-8">
            <span className="text-xs text-indigo-500 font-semibold uppercase">Featured Post</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-2 mb-4">
              The Ultimate Guide to Online Shopping
            </h2>
            <p className="text-gray-600 mb-4">
              Everything you need to know about finding the best deals, avoiding scams, and making secure purchases online.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span>By Admin</span>
              <span>•</span>
              <span>March 14, 2024</span>
              <span>•</span>
              <span>10 min read</span>
            </div>
            <button className="px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition">
              Read Article
            </button>
          </div>
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500" 
              alt="Featured"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {filteredPosts.map(post => (
          <div key={post.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
            <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-indigo-500 font-semibold">{post.category}</span>
                <span className="text-xs text-gray-500">{post.readTime}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
              <div className="flex justify-between items-center">
                <div className="text-xs text-gray-500">
                  <span>{post.author}</span>
                  <span className="mx-1">•</span>
                  <span>{post.date}</span>
                </div>
                <button className="text-indigo-500 text-sm font-medium hover:underline">Read More →</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter */}
      <div className="bg-indigo-50 rounded-lg p-8 text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">Subscribe to Our Newsletter</h3>
        <p className="text-gray-600 mb-6">Get the latest posts delivered right to your inbox.</p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-indigo-500"
          />
          <button className="px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;