import { useNavigate } from "react-router";
import { useProductList } from "../../../hooks/useProductList";
import ProductCard from "../../../utils/ProductCard";
import { useProductController } from "../../../hooks/useProductListController";

const ProductList = () => {
  const { isPending, data, isError, error } = useProductList();
  const {handleDelete}=useProductController();
  const navigate=useNavigate();
  if (isPending) {
    return <h1>loading...</h1>;
  }
  if (isError) {
    return <h1>{error.message}</h1>;
  }
  if (data.length == 0) {
    return <h1>No product found</h1>;
  }
  return (
    <div className="rounded-2xl bg-white flex flex-col m-auto w-dvh">
      <div className="flex align-middle items-center justify-between p-2">
        <h1>Products</h1>
        <button className="py-3 px-5 bg-blue-700 text-gray-200 h-fit w-fit rounded-xl" onClick={()=>navigate("/addProduct")}>
          +Add New Product
        </button>
      </div>
      <div className="flex gap-5 p-3">
        <button className="py-3 px-5 text-black rounded-2xl hover:bg-gray-200">All Product</button>
        <button className="py-3 px-5 text-black rounded-2xl hover:bg-gray-200 active:bg-gray-200">Most Purchased</button>
        <button className="py-3 px-5 text-black rounded-2xl hover:bg-gray-200 active:bg-gray-200">New Arrivals</button>
        <button className="py-3 px-5 text-black rounded-2xl hover:bg-gray-200 active:bg-gray-200">Best Deals</button>
        <button className="py-3 px-5 text-black rounded-2xl hover:bg-gray-200 active:bg-gray-200">Furniture</button>
        <button className="py-3 px-5 text-black rounded-2xl hover:bg-gray-200 active:bg-gray-200">Shoes</button>
      </div>
      <div className=" grid grid-cols-3 gap-10 flex-wrap bg-white p-4 ">
        {data &&
          data.map((product) => {
            return <ProductCard product={product} handleDelete={handleDelete}  />;
          })}
      </div>
    </div>
  );
};
export default ProductList;
