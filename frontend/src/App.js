import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <ProductList />
      </main>
    </div>
  );
}

export default App;
