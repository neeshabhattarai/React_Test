import { useQuery } from "@tanstack/react-query"
import { productService } from "../service/productService"

export const useProductViewById=(id:string)=>{
    const query=useQuery({
        queryKey:['products',id],
        queryFn:()=>productService.getProductById(id)
    })
    return query;
}
