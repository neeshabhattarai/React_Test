import { useProductList } from "../../../hooks/productList";
import ProductCard from "../../../utils/ProductCard";

const ProductList=()=>{
    const {isPending,data,isError,error}=useProductList();
    if(isPending){
        return <h1>loading...</h1>
    }
    if(isError){
        return <h1>{error.message}</h1>
    }
    if(data.length==0){
        return <h1>No product found</h1>
    }
    return <div className=" flex gap-10 flex-wrap">
    {data && data.map((product)=>{
       return <ProductCard {...product}/>
    })}
    </div>

}
export default ProductList;