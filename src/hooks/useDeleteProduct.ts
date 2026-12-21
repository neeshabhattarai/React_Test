import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../service/productService";
import { Key } from "../constants/key";
import type { ProductList } from "../types/productType.types";

export const useDeleteProduct = () => {
  const client = useQueryClient();

  const mutate = useMutation({
    mutationKey: [Key.product.deleteProduct],
    mutationFn: (id: string) => productService.deleteProduct(id),
    // onSuccess:()=>{
    //     client.invalidateQueries({queryKey:[Key.product.getAll]})
    // }
    onMutate: async (deleteProductId) => {
      await client.cancelQueries();
      const previousData = client.getQueryData<ProductList[]>([
        Key.product.getAll,
      ]);
      client.setQueryData<ProductList[]>([Key.product.getAll], (old) => {
      return  old?.filter((old) => old.id !== deleteProductId);
      });
      return { previousData };
    },
    onError: (_error, _id, context) => {
      client.setQueryData([Key.product.getAll], context?.previousData);
    },
    onSettled: async () => {
      await client.invalidateQueries({ queryKey: [Key.product.getAll] });
    },
  });
  return mutate;
};
