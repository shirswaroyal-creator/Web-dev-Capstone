import { useState } from "react";

export default function AddProduct({ addProduct }) {
  const [form, setForm] = useState({
    title: "",
    price: "",
    image: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    addProduct({
      ...form,
      id: Date.now().toString(),
      description: "User added product",
    });

    setForm({ title: "", price: "", image: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <input
        placeholder="Book name"
        className="p-2 mr-2"
        value={form.title}
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        placeholder="Price"
        className="p-2 mr-2"
        value={form.price}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />

      <input
        placeholder="Image URL"
        className="p-2 mr-2"
        value={form.image}
        onChange={(e) =>
          setForm({ ...form, image: e.target.value })
        }
      />

      <button className="bg-purple-500 px-3 py-1 rounded text-white">
        Add
      </button>
    </form>
  );
}