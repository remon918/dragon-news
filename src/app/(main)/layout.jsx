import Header from "@/component/shared/Header";
import Navbar from "@/component/shared/Navbar";
import { montserrat } from "../layout";
import BreakingNews from "@/component/shared/BreakingNews";

const MainLayout = ({ children }) => {
  return (
    <div className={` ${montserrat.className}`}>
      <Header />
      <BreakingNews />
      <Navbar />
      {children}
    </div>
  );
};

export default MainLayout;
