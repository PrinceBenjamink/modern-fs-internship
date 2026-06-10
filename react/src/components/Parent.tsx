

import { useState } from "react";
import Child from "./Child";
export default function Parent() {
    const [count, setCount] = useState(0);
    return (
        <>
        <h1>Count: {count}</h1>
        <Child count = {count} setCount = {setCount}/>
        </>
    )
}