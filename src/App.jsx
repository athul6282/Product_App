import { useState } from 'react'
import './App.css'

/* ---------- PRODUCT DATA ---------- */
const productsData = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: 100,
    category: "Electronics",
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/51vMo-pHZ5L.jpg",
  },
  {
    id: 2,
    name: "Bluetooth Headphones",
    price: 200,
    category: "Electronics",
    rating: 4.2,
    image: "https://m.media-amazon.com/images/I/61RahTQtAqL.jpg",
  },
  {
    id: 3,
    name: "Notebook",
    price: 50,
    category: "Stationery",
    rating: 4.0,
    image: "https://m.media-amazon.com/images/I/718vM+75UNL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: 4,
    name: "Water Bottle",
    price: 80,
    category: "Accessories",
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/71t8zZuv+aL.jpg",
  },
];

/* ---------- COMPONENTS ---------- */
const Navbar = () => (
  <nav className="navbar">
    <h1>Product Listing</h1>
  </nav>
);

const Filters = ({ search, setSearch, category, setCategory, sort, setSort }) => (
  <div className="filters">
    <input
      type="text"
      placeholder="Search product..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <select value={category} onChange={(e) => setCategory(e.target.value)}>
      <option value="All">All Categories</option>
      <option value="Electronics">Electronics</option>
      <option value="Stationery">Stationery</option>
      <option value="Accessories">Accessories</option>
    </select>

    <select value={sort} onChange={(e) => setSort(e.target.value)}>
      <option value="">Sort By</option>
      <option value="priceLow">Price: Low → High</option>
      <option value="priceHigh">Price: High → Low</option>
      <option value="rating">Rating</option>
    </select>
  </div>
);

const ProductCard = ({ product }) => (
  <div className="product-card">
    <img src={product.image} alt={product.name} />
    <h3>{product.name}</h3>
    <p>₹{product.price}</p>
    <p>{product.category}</p>
    <p>⭐ {product.rating}</p>
    <button onClick={() => console.log(product.name)}>
      Add to Cart
    </button>
  </div>
);

/* ---------- MAIN APP ---------- */
function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  let filteredProducts = productsData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (category !== "All") {
    filteredProducts = filteredProducts.filter(
      (p) => p.category === category
    );
  }

  if (sort === "priceLow") filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === "priceHigh") filteredProducts.sort((a, b) => b.price - a.price);
  if (sort === "rating") filteredProducts.sort((a, b) => b.rating - a.rating);

  return (
    <>
      <Navbar />
      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default App;