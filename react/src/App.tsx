// import React from 'react'
// import Navbar from "./components/Navbar";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Users from "./components/Users";
// import Products from "./components/Products";
// import Parent from "./components/Parent";
// import { CounterContext } from "./context/Counter.tsx";
// import { useContext } from "react";
import Products from "./components/Products-Context";
import Cart from "./components/Cart-Context";
function App() {
  // const counterContext = useContext(CounterContext);
  // const handleIncrement = () => {
  //   counterContext.setCount(counterContext.count + 1);
  // }
  // const handleDecrement = () => {
  //   if(counterContext.count > 0)
  //   counterContext.setCount(counterContext.count - 1);
  // }
  return (
    <div>
      <Products />
      <Cart />
      {/* <h1>Count: {counterContext.count}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <span> </span>
      <button onClick={handleDecrement}>Decrement</button> */}
      {/* <Parent/> */}
      {/* <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/dashboard" element={<Dashboard />}></Route>
      </Routes>
      <Users />
      <Products/> */}
    </div>
  );
}

export default App;

// import Counter from './components/Counter.tsx'
// import { useState } from 'react'
// function App() {
//   const [state,setState] = useState(true);
//   function handleClick(){
//     setState(!state);
//   }
//   return (
//     <div>
//       <br></br>
//       <button onClick={handleClick}>Toggle</button>
//       {state && <Counter />}
//     </div>
//   )
// }

// export default App
