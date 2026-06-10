import { useContext } from "react";
import { ProductsContext } from "../context/Products.tsx";

const products = [
  {
    id: 1,
    name: "Mac",
    price: 100000,
  },
  {
    id: 2,
    name: "iPhone",
    price: 150000,
  },
  {
    id: 3,
    name: "Samsung Galaxy S24",
    price: 200000,
  },
];

export default function Products() {
  const { cart, setCart, total, setTotal } = useContext(ProductsContext);
  const handleAddToCart = (product: any) => {
    setTotal(total + product.price);
    setCart([...cart, product]);
    alert(`${product.name} added to cart!`);
  };
  
  return (
    <div>
      <h1>Products</h1>
      {products.map((product: any) => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>{product.price}</p>
          <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
