
import { createContext, useState } from "react";

export const CounterContext = createContext<any>(null);

export const CounterProvider = ({ children }: any) => {
    const [count, setCount] = useState(0);
    return (
        <CounterContext.Provider value={{ count, setCount }}>
            {children}
        </CounterContext.Provider>
    )
}