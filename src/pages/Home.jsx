import Navbar from "../components/Navbar";
import PriceGrid from "../components/PriceGrid";
import CompanyInfo from "../components/CompanyInfo";
import "../App.css";

export default function Home() {
  return (
    <>
      <Navbar />
     

      <div className="layout">
        <div className="left-section">
          <PriceGrid />
        </div>

        <div className="right-section">
          <CompanyInfo />
        </div>
      </div>
    </>
  );
}
