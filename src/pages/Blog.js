import React, { useState } from 'react';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Technology', 'Software Development', 'IT Solutions', 'Industry News'];
  
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Cloud Computing",
      excerpt: "Explore the latest advancements in cloud technology and its impact on businesses.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXQqjtZS9Ls-DLlVrkQJiHY0Ty2PT8fkutVLMEdfsbHN72G9rZLybl1V2TiJTZY1Ab09y0DuiQTTdTL2JTm0uATYGmlSaSXuMRjE6CVpr4OtL3ixo2zYQpWHX-iAm9zyS6VkmXqdOib8rBsvm02M4FsZvpUYU_ry2FzgaUo48EyscI4vmvA5xKwEP_LOQKdrOgZhpbNEu3ysREUDapDO92uwY_7yPzQ_TMC0V5IoizdUn-sLaBXQHCWarpB4YyM9UNq6C6jhDS-K4",
      category: "Technology"
    },
    {
      id: 2,
      title: "Cybersecurity Trends in 2024",
      excerpt: "Stay informed about the emerging cybersecurity threats and how to protect your organization.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAK3-I9bjB2Oc80KBjukHczPQiD_HZm9Zj1zRTVM5jP-mV98_tjINSAgFl2G2wPfj9ii0esrPupnwuPN5YP0IDiooNhoBOMwowCJUfQAiLWin7uGkWkE9eE3Y-5rnRBojxENzqJZfdlZXPhLDBHjL-z1AP-524hPQmSJ8GcjVH0nK4FL0dqPbdwKtNxQbPnU9y5dwLkIxfk4DkTCFTsJtbYu12naGm4T44RYtCVVbQVavQVHm2ZJ-k_-m3Xc5g5N-EOLQERwuI65so",
      category: "IT Solutions"
    },
    {
      id: 3,
      title: "The Rise of AI in Business",
      excerpt: "Discover how artificial intelligence is revolutionizing various industries and driving innovation.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9vE-pHS6UHBlbXFSfnF_mOlHrxFvGp4yOGzcV-GQFoGo5WcR4bJiCr7CWJWrh-nfqwGmaiKDTtLe1P9NOemkPrRNbdBiUZM4C7ARCDH3eu5a7W2XscK8wC22oC44sGU5cWYSS7d5HM4onl7UeLBJJzBQlSJ5YqKxZx-vVQBiYabNmmOZFLINZ0Y0QEypHp1tOEODVOeokFNkU7dgN8fr2OkEHtjd9hNeThKxIQNrEB7IAThgNQAhoZDhOGtpqsqSLac73tiZ6-G4",
      category: "Technology"
    },
    {
      id: 4,
      title: "Best Practices for Software Development",
      excerpt: "Learn about the essential principles and techniques for building high-quality software.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvXklubTW8SzSVUxKOixyEqDWyX7Eif9LWPyj6OCW5k5obW5ILkzxQtH01rkeKN-faMUzYhrrZOeVsmZ-XPpDQ-IxlmWYTyuDnc8LYBUP58wWGb1Nb4XZpf_HSc_rysrCnrNuVrvTgfodSxXXmIHxz3Y6c7NiS-62PwZy4ZvgboJKD2SZeWcWZvF3dPztA1qM8vIAVNEXUsWP4JMc2v6lmzci3JXC1Fz40Nj9-ssVDgjq1m4QOld6Juh5sFTz3sNo673nScUrqyVQ",
      category: "Software Development"
    },
    {
      id: 5,
      title: "IT Infrastructure Management",
      excerpt: "Understand the key components of a robust IT infrastructure and how to optimize its performance.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAj4tSRDlLey_D95IR5Fl_9p2lKmdCJ-L0h974UCoEC-HtzL1mpDj9x4LKGuf0oDBS5IhO3rKOHtgh5-l1gix7SqgtuBwCqX9IdXVl8nDWeNXarFU7synr7JfZs5-C5N5LvraAsLS3r-4R8L8hk5pwmsNv1gKIuWJ-_Zv9BLU82B19TW2mucezRBLooPH3ojRnrduZX1dF8rX0SVNbPb8LlKkFKCOSeamJH5VeyfBNCwVDzBmuZGwL-SpByCz2nHsNgJWYyMFzq_5M",
      category: "IT Solutions"
    },
    {
      id: 6,
      title: "Digital Transformation Strategies",
      excerpt: "Gain insights into the strategies for successfully implementing digital transformation initiatives.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBp-ymPqOC-R6Elk-lnqQK4qHwQJjqcIODduquox_tZmaNEbzgXKsFfq0zLME9QUWPJwyHBzLebIt0G-xOImqO0sNrHU0LKLnrYs16chECuGMIaQnPJsLwP5Hq_aC4LH3bWQ6eK3qrQq3iIbrUBRIzYBWhUDhmmJh__Z_Yu3gfXivzaGwhnFVZFbRytwv0oTP4vLS3Fm7aFVHLHOGIKqDVnSvD56nWTksWICv2JpYcHMQK5dLjW-oqt3_8tVMzwusKdAk4FkBKYLUs",
      category: "Industry News"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold text-slate-900 dark:text-white">Our Blog</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Stay updated with the latest insights and news from APEXSOFT TECHNOLOGY PVT LTD.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="material-symbols-outlined h-5 w-5 text-slate-400">search</span>
            </div>
            <input
              className="block w-full rounded-lg border-slate-300 dark:border-slate-700 bg-background-light dark:bg-background-dark pl-10 pr-4 py-2 text-sm focus:ring-primary focus:border-primary"
              placeholder="Search blog posts"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-primary/20 dark:hover:bg-primary/30'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <div key={post.id} className="card flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div
                className="w-full h-48 bg-cover bg-center"
                style={{ backgroundImage: `url("${post.image}")` }}
              ></div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">{post.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 flex-grow">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-primary font-semibold">{post.category}</span>
                  <button className="text-primary font-semibold text-sm hover:underline">
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500 dark:text-slate-400">No blog posts found matching your criteria.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default Blog;
