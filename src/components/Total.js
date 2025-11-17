import { useContext } from "react";
import TotalContext from "../store/totalContext";

const Total = () =>{
    const total = useContext(TotalContext);
    // return (
    //     <TotalContext.Consumer>
    //         {(total) => {
    //             return (
    //                 <div className="total-ctr">
    //                     <h3>Total</h3>
    //                     {total}
    //                 </div>
    //             )
    //         }}
    //     </TotalContext.Consumer>
        
    // )
    return (
                <div className="total-ctr">
                    <h3>Total</h3>
                    {total}
                </div>
            )
}
export default Total;