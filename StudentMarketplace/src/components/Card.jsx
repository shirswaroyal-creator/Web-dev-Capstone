export default function Card({ product }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition duration-300 p-4">
      <img
        src={product.image}
        className="h-40 mx-auto object-contain"
      />

      <h2 className="text-sm mt-3 font-semibold line-clamp-2">
        {product.title}
      </h2>

      <p className="text-green-500 font-bold mt-1">
        ₹{product.price}
      </p>
    </div>
  );
}