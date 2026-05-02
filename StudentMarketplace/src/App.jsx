import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";
import { useState } from "react";
import { useProducts } from "./hooks/useProducts";
import Navbar from "./components/Navbar";
import Card from "./components/Card";
import Loader from "./components/Loader";
import AddProduct from "./components/AddProduct";
import { useStore } from "./context/Store";
import toast from "react-hot-toast";

export default function App() {
  const [dark, setDark] = useState(false);
  const [userProducts, setUserProducts] = useState([]);
  const [search, setSearch] = useState("");

  const { products, loading } = useProducts();
  const { cart, wishlist, addToCart, removeFromCart, toggleWishlist } =
    useStore();

  const toggleDark = () => {
    setDark((prev) => {
      const newMode = !prev;
      document.documentElement.classList.toggle("dark", newMode);
      return newMode;
    });
  };

  const addProduct = (product) => {
    setUserProducts((prev) => [product, ...prev]);
  };

  const allProducts = [...userProducts, ...products];

  const filteredProducts =
    search.trim() === ""
      ? allProducts
      : allProducts.filter((item) =>
          item.title?.toLowerCase().includes(search.toLowerCase())
        );

  // 🏠 HOME
  const Home = () => (
    <>
      <Navbar toggleDark={toggleDark} />

      <AddProduct addProduct={addProduct} />

      {/* SEARCH */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="🔍 Search books..."
        className="w-full max-w-3xl mx-auto block p-3 mt-4 rounded-xl bg-gray-100 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500"
      />

      {/* PRODUCTS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
        {filteredProducts.map((product) => {
          const isWishlisted = wishlist.find(
            (p) => p.id === product.id
          );

          return (
            <div key={product.id} className="relative">
              <Link to={`/details/${product.id}`}>
                <Card product={product} />
              </Link>

              {/* ❤️ WISHLIST */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  const exists = wishlist.find(
                    (p) => p.id === product.id
                  );

                  toggleWishlist(product);

                  if (exists) {
                    toast("Removed from wishlist 💔");
                  } else {
                    toast.success("Added to wishlist ❤️");
                  }
                }}
                className={`absolute top-3 right-3 text-2xl transition ${
                  isWishlisted
                    ? "text-red-500 scale-125"
                    : "text-gray-300 hover:text-red-400"
                }`}
              >
                {isWishlisted ? "❤️" : "🤍"}
              </button>

              {/* 🛒 CART */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addToCart(product);
                  toast.success("Added to cart 🛒");
                }}
                className="absolute bottom-3 left-3 bg-green-500 px-3 py-1 text-xs rounded text-white"
              >
                Add
              </button>
            </div>
          );
        })}
      </div>

      {loading && <Loader />}
    </>
  );

  // ❤️ WISHLIST PAGE
  const Wishlist = () => (
    <>
      <Navbar toggleDark={toggleDark} />

      <div className="p-6">
        <h1 className="text-2xl mb-4">❤️ Wishlist</h1>

        {wishlist.length === 0 ? (
          <p>No wishlist items</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <Card key={item.id} product={item} />
            ))}
          </div>
        )}
      </div>
    </>
  );

  // 🛒 CART
  const Cart = () => (
    <>
      <Navbar toggleDark={toggleDark} />
      <div className="p-6">
        <h1 className="text-xl mb-4">🛒 Cart</h1>

        {cart.length === 0 ? (
          <p>No items</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between bg-white/10 p-3 mb-2 rounded"
            >
              <span>{item.title}</span>

              <button
                onClick={() => {
                  removeFromCart(item.id);
                  toast("Removed from cart ❌");
                }}
                className="text-red-400"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );

  // 📄 DETAILS
  const Details = () => {
    const { id } = useParams();

    const product = allProducts.find(
      (p) => String(p.id) === String(id)
    );

    if (!product) return <p className="p-4">Loading...</p>;

    return (
      <>
        <Navbar toggleDark={toggleDark} />
        <div className="p-6 text-center">
          <img
            src={product.image}
            className="h-60 mx-auto object-contain"
          />
          <h1 className="text-xl font-bold mt-4">
            {product.title}
          </h1>
          <p className="mt-2">{product.description}</p>
          <p className="text-green-500 mt-2">₹{product.price}</p>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/details/:id" element={<Details />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}