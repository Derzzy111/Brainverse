import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function StudentLayout() {
  return (
    <div className="student-layout">
      <Sidebar />

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default StudentLayout;