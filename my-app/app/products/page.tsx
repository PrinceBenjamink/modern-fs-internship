import { prisma } from "@/lib/prisma";
import { storeProducts } from "../actions/storeFoods";
import LogoutButton from "../components/LogoutButton";
export default async function ProductsPage() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();
  await storeProducts(data.products);

  const products = await prisma.products.findMany();

  return (
    <div>
      <LogoutButton />
      <h1>Products</h1>
      {products.map((item) => (
        <div key={item.id}>
          <h2>{item.name}</h2>
          <p>{item.description}</p>
          <p>Price: ${item.price}</p>
        </div>
      ))}
    </div>
  );
}
