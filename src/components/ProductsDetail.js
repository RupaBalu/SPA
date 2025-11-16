import { useLocation, useOutletContext, useParams } from "react-router-dom";

const ProductsDetail = () => {
     {/* use useParam hook which fgives object literal, that gives key value, so we can destructire the key which could be (id) */}
    const {id} = useParams();
    // const obj = useOutletContext();
    const obj = useLocation();
    return (
        <>
            <h1>ProductsDetail {id}</h1>
            {/* <h5>{JSON.stringify(obj[id-1])}</h5> */}
            <h5>{JSON.stringify(obj)}</h5>
        </>
    )
}
export default ProductsDetail;