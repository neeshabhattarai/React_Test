import { createBrowserRouter } from "react-router";
import ProductList from "./component/Product/ProductList";
import Home from "./component/Home/Home";
import ProductViewById from "./component/Product/ProductViewById";

export const route = createBrowserRouter([
  {
    path: "/",
    Component: Home,
    children: [
      { path: "/product", index: true, Component: ProductList },
      { path: "/view/:id", Component:ProductViewById},
    ],
  },
]);
