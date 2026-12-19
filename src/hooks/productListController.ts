import { useNavigate } from "react-router";
import type { ProductInput } from "../types/productType.types";
import { useProductAdd } from "./useAddProduct";

export const useProductController = () => {
  const { mutateAsync } = useProductAdd();
  const navigate = useNavigate();
  const handleAdd = async (data: ProductInput) => {
    await mutateAsync(data);
    return navigate("/");
  };
  return { handleAdd };
};
