import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProductInput } from "../types/productType.types";
import { productService } from "../service/productService";
import { Key } from "../constants/key";

export const useUpdateProduct = () => {
const client=useQueryClient();

 const mutate= useMutation({
    mutationKey:[Key.product.updateproduct],
    mutationFn: ({id,product}:{id:string,product:ProductInput}) =>
      productService.updateProduct(id,product),
    onSuccess:()=>{
        client.invalidateQueries({queryKey:[Key.product.getAll]})
    }
  });
  return mutate;
};
