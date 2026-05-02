import { Link } from "react-router-dom";

export default function Navbar({ toggleDark }) {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white dark:bg-gray-900 shadow-md">
      <h1 className="text-lg font-bold text-purple-600">
        📚 Student Marketplace
      </h1>

      <div className="flex items-center gap-6 text-sm font-medium">
        <Link to="/" className="hover:text-purple-500">
          Home
        </Link>

        <Link to="/cart" className="hover:text-purple-500">
          Cart
        </Link>

        <Link to="/wishlist" className="hover:text-purple-500">
          ❤️ Wishlist
        </Link>

        <button
          onClick={toggleDark}
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 rounded text-white"
        >
          🌙
        </button>
      </div>
    </nav>
  );
}