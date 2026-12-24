import { BookOpen } from "lucide-react";

function Navbar() {
  return (
    <header className="bg-[#f6f4ed]">
      <nav className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="bg-[#111111] text-white p-1.5 rounded-lg">
            <BookOpen size={18} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            folio.
          </span>
        </a>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 text-sm">
          <li>
            <a href="/" className="font-semibold text-[#111111]">
              Home
            </a>
          </li>

          <li>
            <a href="/blogs" className="text-gray-500 hover:text-black">
              Blogs
            </a>
          </li>

          <li>
            <a href="/about" className="text-gray-500 hover:text-black">
              About
            </a>
          </li>

          <li>
            <a href="/contact" className="text-gray-500 hover:text-black">
              Contact
            </a>
          </li>
        </ul>

        {/* Login Button */}
        <a
          href="/login"
          className="bg-[#111111] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          Login
        </a>

      </nav>
    </header>
  );
}

export default Navbar;