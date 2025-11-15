import logo from './logo.svg';
import './App.css';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Products from './components/Products';

// for routing we need to install react-router-dom
// and import browser router in main js and wrap our componnet inside browser router
// and import routes, route in respective js
// wrap comp what we are going to route inside routes
// a href = > will reload entire pageXOffset, to avoid that use 
// link to => SPA

function App() {
  return (
    <div className="App">
      <ul>
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/products">Products</Link></li>
      </ul>
      <hr />
     <Routes>
      <Route path="/home" Component={Home}></Route>
      <Route path="/about" Component={About}></Route>
      <Route path="/products" Component={Products}></Route>
     </Routes>
    </div>
  );
}

export default App;
