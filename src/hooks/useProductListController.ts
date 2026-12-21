import { useNavigate } from "react-router";
import type { ProductInput } from "../types/productType.types";
import { useProductAdd } from "./useAddProduct";
import { useDeleteProduct } from "./useDeleteProduct";

export const useProductController = () => {
  const { mutateAsync } = useProductAdd();
  const { mutateAsync: deleteProduct } = useDeleteProduct();
  const navigate = useNavigate(); 

  const handleAdd = async (data: ProductInput) => {
    await mutateAsync(data);
    return navigate("/");
  };

  const handleDelete = async (id: string) => {
    await deleteProduct(id);
  };

  return { handleAdd, handleDelete };
};
