import axios from "axios";

export const getProducts = async () => {
  const res = await axios.get(
    "https://www.googleapis.com/books/v1/volumes?q=subject:education"
  );

  return res.data.items.map((item, index) => ({
    id: item.id || index.toString(),
    title: item.volumeInfo.title,
    price: Math.floor(Math.random() * 500) + 100,
    image:
      item.volumeInfo.imageLinks?.thumbnail ||
      "https://dummyimage.com/300x400/000/fff&text=Book",
    description: item.volumeInfo.description || "No description available",
  }));
};