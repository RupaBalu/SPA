import { useState } from "react";
import Total from "./Total";
import Cart from "./Cart";
import TotalContext from "../store/totalContext";


const Home = () => {
    const products = [
        {
            id:1,
            pname:'Mango',
            price: 10
        },
        {
            id:2,
            pname:'Apple',
            price: 20
        },
        {
            id:3,
            pname:'Banana',
            price: 30
        }
    ]
    const [ total, setTotal ] = useState(0);
    const [ cart, setCart ] = useState([]);

    const handleChange = (e) => {
        
        let price = e.target.value;
        let pName = e.target.options[e.target.selectedIndex].text;
        let obj = {price, pName};
        let tcart = [...cart];
        tcart.push(obj);
        setCart(tcart);
        let tPrice = parseInt(price);
        tPrice = tPrice + total;
        setTotal(tPrice);
    }

    return (
        <div className="container">
            <div className="product-ctr">
                <h3>Product Components</h3>
                <select onChange={handleChange}>
                    {products.map((product) => (
                        <option key={product.id} value={product.price}>{product.pname}-{product.price}</option>
                    ))};
                </select>
            </div>
            <TotalContext.Provider value={total}>
                <Cart cart={cart}/>
                <Total/>
            </TotalContext.Provider>
            
        </div>
    )
}

export default Home;