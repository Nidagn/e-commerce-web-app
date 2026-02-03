import { productData } from "./data";
import ProductCard from "./components/ProductCard";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <h1>E-Ticaret Ürün Listesi</h1>
      <div className="product-grid">
        {productData.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
}

export default App;
