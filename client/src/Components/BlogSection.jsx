import { useState } from "react";
import CategoryFilter from "./CategoryFilter";
import BlogGrid from "./BlogGrid";
import blogs from "../Data/blogs";

function BlogSection() {
  const [activeCategory, setActiveCategory] = useState("All Posts");

  const filteredBlogs =
    activeCategory === "All Posts"
      ? blogs
      : blogs.filter((blog) => blog.category === activeCategory);

  return (
    <section>
      <CategoryFilter
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <BlogGrid blogs={filteredBlogs} />
    </section>
  );
}

export default BlogSection;