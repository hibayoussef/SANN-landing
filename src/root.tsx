import { Outlet } from "react-router-dom";
import Header from "./sections/Header/Header";
import download from "../public/images/shape/download.png";
import Footer from "./sections/Footer/Footer";
const Root = () => {
  return (
    <div className="">
      <Header />
      <Outlet />
       <div className="icon-msg">
              <a href="#">
                <img src={download} alt="chtBtn" />
              </a>
              
            </div>
          <Footer />
    </div>
  );
};

export default Root;
