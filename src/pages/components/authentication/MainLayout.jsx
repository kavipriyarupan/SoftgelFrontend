import Sidebar from "../../components/authentication/Sidebar";
import Header from "./Header";
import Footer from "./Footer";

const MainLayout = ({ children }) => {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Fixed Sidebar */}
      <div className="fixed top-0 left-0 h-screen w-64 z-10">
        <Sidebar />
      </div>

      {/* Main Content Area with left margin to avoid overlapping the fixed sidebar */}
      <div className="flex flex-col flex-1 ml-64 bg-gray-50">
        <Header />
        <main className="flex-1 p-6 overflow-auto">{children}</main>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
