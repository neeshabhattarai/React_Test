import { Outlet } from "react-router";
import NavBar from "../../lib/ui/NavBar";

export default function Home() {
  return (
    <div className="flex gap-5">
        <div className="p-2 rounded-xl bg-white">
      <NavBar />
        </div>
      
      <Outlet />
    </div>
  );
}
