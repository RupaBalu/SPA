import logo from './logo.svg';
import './App.css';
import { Link, Route, Routes, useRoutes } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Products from './components/Products';
import ProductsDetail from './components/ProductsDetail';
import Notfound from './components/Notfound';

// for routing we need to install react-router-dom
// and import browser router in main js and wrap our componnet inside browser router
// and import routes, route in respective js
// wrap comp what we are going to route inside routes
// a href = > will reload entire pageXOffset, to avoid that use 
// link to => SPA

function App() {
  let routesObj = useRoutes(
    [
      {
        path: '/',
        children: [
          {
           index: true,
           element: <Home />
          },
          {
            path: '/about',
            element: <About/>
          },
          {
            path: '/products',
            element: <Products/>,
            children:[
              {
                path: ':id',
                element: <ProductsDetail />
              } 
            ]
          },
          {
            path : '*',
            element: <Notfound />
          }
        ]
      }
    ]
  )
  return (
    <div className="App">
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/products">Products</Link></li>
      </ul>
      <hr />
      {/* index will refer to its immediate parent componnet */}
      {/* <Route path="/products" Component={Products}></Route>
      <Route path="/product/:id" Component={ProductsDetail}></Route> */ }
      {/* dynamic routing(route params) : then could be anything */}
      {/* use useParam hook which fgives object literal, that gives key value, so we can destructire the key which could be (id) */}
     {/* <Routes>
      <Route path="/" Component={Home}></Route>
      <Route path="/about" Component={About}></Route>
      
      <Route path="/products" Component={Products}>
        <Route path=":id" Component={ProductsDetail}></Route>
      </Route>
      <Route path='*' element={<Notfound /> } />
     </Routes> */}
     {routesObj}
    </div>
  );
}

export default App;
