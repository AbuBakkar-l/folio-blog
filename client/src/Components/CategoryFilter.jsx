function CategoryFilter({ activeCategory, setActiveCategory }) {
  const categories = [
    "All Posts",
    "Technology",
    "Business",
    "Lifestyle",
    "Education",
    "Design",
  ];

  return (
    <section className="px-6 py-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
            className={`px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors duration-200 ${
              activeCategory === category
                ? "bg-[#111111] text-white"
                : "bg-[#f1f0eb] text-gray-600 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryFilter;