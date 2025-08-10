"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Calendar, Clock, ArrowRight, Tag } from "lucide-react"

import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    id: 1,
    title: "Building Modern React Applications with Next.js 14",
    excerpt: "Explore the latest features in Next.js 14 and learn how to build performant, scalable React applications with the App Router.",
    content: "Full article content here...",
    author: "John Doe",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "React",
    tags: ["Next.js", "React", "JavaScript"],
    featured: true
  },
  {
    id: 2,
    title: "Mastering CSS Grid and Flexbox for Modern Layouts",
    excerpt: "A comprehensive guide to creating responsive layouts using CSS Grid and Flexbox, with practical examples and best practices.",
    content: "Full article content here...",
    author: "John Doe",
    date: "2024-01-10",
    readTime: "12 min read",
    category: "CSS",
    tags: ["CSS", "Layout", "Responsive Design"],
    featured: false
  },
  {
    id: 3,
    title: "TypeScript Best Practices for Frontend Development",
    excerpt: "Learn essential TypeScript patterns and practices that will make your frontend code more maintainable and type-safe.",
    content: "Full article content here...",
    author: "John Doe",
    date: "2024-01-05",
    readTime: "10 min read",
    category: "TypeScript",
    tags: ["TypeScript", "JavaScript", "Best Practices"],
    featured: true
  },
  {
    id: 4,
    title: "Optimizing Web Performance with Modern Tools",
    excerpt: "Discover the latest tools and techniques for optimizing web performance, from bundle analysis to image optimization.",
    content: "Full article content here...",
    author: "John Doe",
    date: "2023-12-28",
    readTime: "15 min read",
    category: "Performance",
    tags: ["Performance", "Optimization", "Web Vitals"],
    featured: false
  },
  {
    id: 5,
    title: "Creating Smooth Animations with Framer Motion",
    excerpt: "Learn how to create beautiful, performant animations in React applications using Framer Motion library.",
    content: "Full article content here...",
    author: "John Doe",
    date: "2023-12-20",
    readTime: "7 min read",
    category: "Animation",
    tags: ["Framer Motion", "React", "Animation"],
    featured: false
  },
  {
    id: 6,
    title: "Building Accessible Web Applications",
    excerpt: "A practical guide to web accessibility, covering ARIA attributes, semantic HTML, and testing strategies.",
    content: "Full article content here...",
    author: "John Doe",
    date: "2023-12-15",
    readTime: "11 min read",
    category: "Accessibility",
    tags: ["Accessibility", "ARIA", "Semantic HTML"],
    featured: false
  },
]

const categories = ["All", "React", "CSS", "TypeScript", "Performance", "Animation", "Accessibility"]

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [filteredPosts, setFilteredPosts] = useState(blogPosts)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    filterPosts(term, selectedCategory)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    filterPosts(searchTerm, category)
  }

  const filterPosts = (search: string, category: string) => {
    let filtered = blogPosts

    if (category !== "All") {
      filtered = filtered.filter(post => post.category === category)
    }

    if (search) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
      )
    }

    setFilteredPosts(filtered)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen py-16">
      <div className="container">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-6 mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold">Blog</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Thoughts, tutorials, and insights about frontend development, web technologies, and the ever-evolving world of code.
          </p>
        </motion.section>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6 mb-12"
        >
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Featured Posts */}
        {selectedCategory === "All" && searchTerm === "" && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-bold mb-8">Featured Articles</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {blogPosts.filter(post => post.featured).map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="h-48 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                    <div className="text-4xl">📝</div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(post.date)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {post.readTime}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md flex items-center gap-1"
                        >
                          <Tag className="h-3 w-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button variant="ghost" className="group/btn p-0 h-auto">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.section>
        )}

        {/* All Posts */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-8">
            {selectedCategory === "All" ? "All Articles" : `${selectedCategory} Articles`}
            <span className="text-sm font-normal text-muted-foreground ml-2">
              ({filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'})
            </span>
          </h2>
          
          <div className="space-y-8">
            <AnimatePresence>
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group bg-card border rounded-lg p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-32 h-32 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-2xl">📝</div>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {formatDate(post.date)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {post.readTime}
                        </div>
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground">{post.excerpt}</p>
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Button variant="ghost" className="group/btn p-0 h-auto">
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-muted-foreground">No articles found matching your criteria.</p>
            </motion.div>
          )}
        </motion.section>
      </div>
    </div>
  )
}
