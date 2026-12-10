
import { useState } from "react";
import "./App.css";

function App() {
  const [cart, setCart] = useState(0);
  const [search, setSearch] = useState("");

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1499,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 1999,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 2499,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
      id: 4,
      name: "Backpack",
      price: 999,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">

      <header>
        <h2 className="logo">ShopEasy</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="cart">
          🛒 Cart ({cart})
        </div>
      </header>

      <section className="hero" id="home">
        <h1>Welcome to ShopEasy!</h1>
        <p>Discover amazing products at amazing prices.</p>
        <a href="#products" className="shop-btn">
          Shop Now
        </a>
      </section>

      <section className="products" id="products">
        <h2>Featured Products</h2>

        <div className="product-container">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <p>₹{product.price}</p>

              <button onClick={() => setCart(cart + 1)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p>No products found.</p>
        )}
      </section>

      <footer id="contact">
        <p>© 2026 ShopEasy. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
