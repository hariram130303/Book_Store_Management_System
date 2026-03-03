import { useState } from "react";
import { api } from "../api/axios";

export default function AddBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    price: "",
    genre: "",
    stock: "",
    isbn: "",
    imageUrl: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/books", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });

      alert("Book added successfully!");

      // Reset form
      setForm({
        title: "",
        author: "",
        description: "",
        price: "",
        genre: "",
        stock: "",
        isbn: "",
        imageUrl: "",
      });

    } catch (err) {
      alert("Error adding book");
    }
  };

  return (
    <div className="page">
      <form onSubmit={handleSubmit} className="form-box">
        <h2>Add Book</h2>

        <input
          className="input"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="input"
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />

        <textarea
          className="input"
          placeholder="Description"
          style={{ minHeight: "70px" }}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          className="input"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          className="input"
          placeholder="Genre"
          value={form.genre}
          onChange={(e) => setForm({ ...form, genre: e.target.value })}
        />

        <input
          className="input"
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />

        <input
          className="input"
          placeholder="ISBN"
          value={form.isbn}
          onChange={(e) => setForm({ ...form, isbn: e.target.value })}
        />

        <input
          className="input"
          placeholder="Image URL"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
        />

        <button className="btn btn-primary" type="submit">
          Add Book
        </button>
      </form>
    </div>
  );
}
