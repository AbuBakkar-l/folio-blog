import { ArrowUpRight } from "lucide-react";

function BlogCard({ image, category, title, description, date }) {
  return (
    <article className="group">

      {/* Blog Image */}
      <div className="overflow-hidden rounded-xl">
        <img
          src={image}
          alt={title}
          className="w-full h-56 object-cover"
        />
      </div>

      {/* Blog Content */}
      <div className="pt-4">

        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          {category}
        </span>

        <h2 className="mt-2 text-xl font-bold text-[#111111]">
          {title}
        </h2>

        <p className="mt-2 text-sm text-gray-500 leading-relaxed">
          {description}
        </p>

        {/* Card Footer */}
        <div className="mt-4 flex items-center justify-between">

          <span className="text-xs text-gray-400">
            {date}
          </span>

          <button className="flex items-center gap-1 text-sm font-medium cursor-pointer">
            Read More
            <ArrowUpRight size={16} />
          </button>

        </div>
      </div>

    </article>
  );
}

export default BlogCard;