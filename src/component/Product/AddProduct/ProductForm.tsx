import { useForm } from "react-hook-form";
import type { ProductInput } from "../../../types/productType.types";
import { useProductController } from "../../../hooks/productListController";

export default function AddProduct() {
  const { handleAdd } = useProductController();
  const { register, handleSubmit } = useForm<ProductInput>();

  const productSubmit = async (data: ProductInput) => {
    await handleAdd(data);
  };

  return (
    <form
      className="max-w-lg mx-auto space-y-4 p-6"
      onSubmit={handleSubmit(productSubmit)}
    >
      <h2 className="text-2xl font-bold">Add Product</h2>

      <div>
        <label>Product Title</label>
        <input
          type="text"
          {...register("title")}
          placeholder="Enter product name"
          className="w-full border rounded-lg p-2"
        />
      </div>

      <div>
        <label>Description</label>
        <textarea
          {...register("description")}
          placeholder="Enter description"
          className="w-full border rounded-lg p-2"
        />
      </div>

      <div>
        <label>Price</label>
        <input
          type="number"
          {...register("price", { valueAsNumber: true })}
          placeholder="Enter price"
          className="w-full border rounded-lg p-2"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded-lg"
      >
        Add Product
      </button>
    </form>
  );
}
