// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
// import { CounterProvider } from './context/Counter.tsx';
import { ProductProvider } from './context/Products.tsx';
createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <ProductProvider>
    <App/>
    </ProductProvider>
  </BrowserRouter>
)