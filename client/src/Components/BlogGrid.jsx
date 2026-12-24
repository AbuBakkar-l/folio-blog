import BlogCard from "./BlogCard";

function BlogGrid({ blogs }) {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-10">
      {blogs.length === 0 ? (
        <div className="text-center py-16">
          <h2 className="text-xl font-semibold text-gray-800">
            No blogs found
          </h2>

          <p className="mt-2 text-gray-500">
            There are no posts in this category yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              image={blog.image}
              category={blog.category}
              title={blog.title}
              description={blog.description}
              date={blog.date}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default BlogGrid;