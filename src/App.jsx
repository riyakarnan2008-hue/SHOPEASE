
import './App.css'

function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <h1>ShopEase</h1>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#categories">Categories</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="cart">🛒 Cart (0)</button>
      </nav>

      <section className="hero" id="home">
        <div>
          <h2>Discover Your Style</h2>
          <p>Find your favourite products at amazing prices.</p>
          <button>Shop Now</button>
        </div>
      </section>

      <h2 className="heading" id="categories">
        Shop By Category
      </h2>

      <div className="categories">
        <div>👗 Fashion</div>
        <div>💄 Beauty</div>
        <div>📱 Electronics</div>
        <div>🏠 Home Decor</div>
      </div>

      <h2 className="heading" id="products">
        Featured Products
      </h2>

      <div className="products">
        <div className="product">
          <img src="https://placehold.co/250x180?text=Shoes" />
          <h3>Stylish Shoes</h3>
          <p>₹999</p>
          <button>Add to Cart</button>
        </div>

        <div className="product">
          <img src="https://placehold.co/250x180?text=Watch" />
          <h3>Smart Watch</h3>
          <p>₹1499</p>
          <button>Add to Cart</button>
        </div>

        <div className="product">
          <img src="https://placehold.co/250x180?text=Bag" />
          <h3>Hand Bag</h3>
          <p>₹799</p>
          <button>Add to Cart</button>
        </div>
      </div>

      <footer id="contact">
        <p>© 2026 ShopEase | All Rights Reserved</p>
      </footer>

    </div>
  )
}

export default App
