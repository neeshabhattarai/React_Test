import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProductInput, ProductList } from "../types/productType.types";
import { productService } from "../service/productService";
import { Key } from "../constants/key";

export const useUpdateProduct = () => {
  const client = useQueryClient();

  const mutate = useMutation({
    mutationKey: [Key.product.updateproduct],
    mutationFn: ({ id, product }: { id: string; product: ProductInput }) =>
      productService.updateProduct(id, product),
    // onSuccess:()=>{
    //     client.invalidateQueries({queryKey:[Key.product.getAll]})
    // },
    onMutate:async ({ id, product }: { id: string; product: ProductInput }) => {
      await client.cancelQueries({queryKey:[Key.product.getAll]})
      const previousData = client.getQueryData<ProductList[]>([Key.product.getAll]);
      client.setQueryData<ProductList[] | undefined>([Key.product.getAll], (old) => 
        ( old?.map((val:ProductList) => (val.id === id ? {...val, ...product ,id:val.id} : val)))
      );
      return { previousData };
    },

    onError: (_error, _id, context) => {
      client.setQueryData<ProductList[]>(
        [Key.product.getAll],
        context?.previousData,
      );
    },
    onSettled: () => {
      client.invalidateQueries({ queryKey: [Key.product.getAll] });
    },
  });
  return mutate;
};
