import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Layout from './Layout'
import Home from './components/Home'
import About from './components/About'
import Products from './components/Products'
import Cart from './components/Cart'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'

const products = [
  { id: 1, name: 'Laptop', price: 999, image: 'laptop.webp' },
  { id: 2, name: 'Smartphone', price: 699, image: 'smartphone.webp' },
  { id: 3, name: 'Headphones', price: 199, image: 'headphone.jpg' },
  { id: 4, name: 'Tablet', price: 399, image: 'tablet.jpg' },
  { id: 5, name: 'Watch', price: 299, image: 'watch.avif' },
  { id: 6, name: 'Camera', price: 799, image: 'camera.jpg' }
];

function App() {
  const [cart, setCart] = useState([])
  /* 
      cart === [
                  { id: 6, name: 'Camera', price: 799, image: 'camera.jpg', quantiy: 2 },
                  { id: 5, name: 'Watch', price: 299, image: 'watch.avif', quantiy: 1 }
              ]
      prevCart === [
                      { id: 6, name: 'Camera', price: 799, image: 'camera.jpg', quantiy: 2 },
                  { id: 5, name: 'Watch', price: 299, image: 'watch.avif', quantiy: 1 }
              
                  ]
      
  */
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

   /* 
      cart === [
                  { id: 6, name: 'Camera', price: 799, image: 'camera.jpg', quantiy: 2 },
                  { id: 5, name: 'Watch', price: 299, image: 'watch.avif', quantiy: 1 }
               ]
      prevCart === [
                      { id: 6, name: 'Camera', price: 799, image: 'camera.jpg', quantiy: 1 },
                  { id: 5, name: 'Watch', price: 299, image: 'watch.avif', quantiy: 1 }
              
                  ]
      
  */

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const clearCart = () => {
    setCart([]);
  };

  const isInCart = (productId) => {
    return cart.some(item => item.id === productId);
  };

  const getCartItem = (productId) => {
    return cart.find(item => item.id === productId);
  };

  // Cart props object to pass down
  const cartProps = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalItems,
    getTotalPrice,
    clearCart,
    isInCart,
    getCartItem
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout cartProps={cartProps} />}>
        <Route path="" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products products={products} cartProps={cartProps} />} />
        <Route path="cart" element={<Cart cartProps={cartProps} />} />
      </Route>
    )
  );

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
