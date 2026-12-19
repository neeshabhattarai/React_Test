import { RouterProvider } from "react-router";
import "./App.css";
import { route } from "./route";

function App() {
  return (
    <div className="bg-gray-200 p-3.5">
      <RouterProvider router={route}/>
    </div>
  );
}

export default App;
