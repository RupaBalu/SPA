import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
const Products = () => {
    const [products, setProducts] = useState([
        {id:1, name: 'Mango'},
        {id:2, name: 'Jack Fruit'},
        {id:3, name: 'Banana'}
    ])
    return (
        <>
        <ul>
            {products.map((product) => (
                <li><Link state={product} to={`/products/${product.id}`}>{product.name}</Link></li>
            ))}
        </ul>
        <Outlet context={products}/> 
        {/* if we nest some component then we have to use outlet to display our child comp.
        this means the place where we have outlet is the place where child comp will get render */}
        </>
        
    )
}

export default Products;