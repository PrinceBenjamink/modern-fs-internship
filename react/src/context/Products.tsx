
import { createContext, useState } from "react";

export const ProductsContext = createContext<any>(null);

export const ProductProvider = ({ children }: any) => {
    const [cart, setCart] = useState<any>([]);
    const [total, setTotal] = useState(0);
    return (
        <ProductsContext.Provider value={{ cart, setCart, total, setTotal }}>
            {children}
        </ProductsContext.Provider>
    )
}