import TotalContext from "../store/totalContext";

const Cart = (props) => {
    return (
        <TotalContext.Consumer>
            {(total)=>{
                return (
                    <div className="cart-ctr">
                        <h3>Cart Componet</h3>
                        <h4>{total}</h4>
                        <ul>
                            {props.cart.map((item) => (
                                <li key={item.id}>{item.pName}</li>
                            ))}
                        </ul>
                    </div>
                )
            }}
        </TotalContext.Consumer>
         
    )
}
export default Cart;