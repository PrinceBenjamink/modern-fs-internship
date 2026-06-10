import { useContext } from "react";
import { ProductsContext } from "../context/Products.tsx";

export default function Cart() {
  const { cart, setCart, total, setTotal } = useContext(ProductsContext);
  const price = cart.reduce(
    (acc: number, product: any) => acc + product.price,
    0,
  );
  setTotal(price);

  function handleRemoveFromCart(product: any) {
    const index = cart.findIndex((item: any) => item.id === product.id);
    if (index === -1) return;
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    setTotal(total - product.price);
    alert(`${product.name} removed from cart!`);
  }

  return (
    <div>
      <h2>Cart</h2>
      {cart.map((product: any) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>{product.price}</p>
          <button onClick={() => handleRemoveFromCart(product)}>
            Remove from Cart
          </button>
        </div>
      ))}
      <h2>Total: {total}</h2>
    </div>
  );
}
