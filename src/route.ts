import { createBrowserRouter } from "react-router";
import ProductList from "./component/Product/ProductList";
import Home from "./component/Home/Home";
import ProductViewById from "./component/Product/ProductViewById";
import AddProduct from "./component/Product/AddProduct/ProductForm";

export const route = createBrowserRouter([
  {
    path: "/",
    Component: Home,
    children: [
      { index: true, Component: ProductList },
      { path: "view/:id", Component:ProductViewById},
      {path:'addProduct',Component:AddProduct}
    ],
  },
]);
