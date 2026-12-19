import { Link } from "react-router";

export default function NavBar() {
  return (
    <div className="flex flex-col gap-8 p-4 rounded-xl bg-white text-black justify-between">
      <div className="flex justify-between">
        <div className="pt-2 text-blue-800 font-bold text-2xl">NeoCommerce</div>
      </div>
      <div className="p-2 flex flex-col items-start font-semibold gap-3 text-xl text-gray-600">
        <Link to={"/"}>Dashboard</Link>
        <Link to="/Product">Product</Link>
      </div>
      <div className="align-bottom">
        <div>Logout</div>
      </div>
    </div>
  );
}
