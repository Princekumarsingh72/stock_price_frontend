
import { useEffect, useRef, useState } from "react";
import PriceCard from "./PriceCard";
import "./PriceGrid.css";
import { getStockPriceData } from "../services/stcok-price";
import BetterPriceForm from "./BetterPriceForm";
import Hero from "./Hero";

export default function PriceGrid() {
  const [prices, setPrices] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(0.0);
  const [actionType, setActionType] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalRef = useRef(null);

  async function fetchStockPrices() {
    try {
      const response = await getStockPriceData();
      if (response?.success) {
        setPrices(response?.data)
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchStockPrices()
  }, [])



  const handleBuy = () => {
    const minPrice = Math.min(...prices.map((p) => p.price));
    const index = prices.findIndex((p) => p.price === minPrice);
    setSelectedIndex(index);
    setSelectedPrice(minPrice)

    setActionType("buy");
  };

  const handleSell = () => {
    const maxPrice = Math.max(...prices.map((p) => p.price));
    const index = prices.findIndex((p) => p.price === maxPrice);
    setSelectedIndex(index);
    setSelectedPrice(maxPrice)
    setActionType("sell");
  };

  const handlGetBestPrice = () => {
    setIsModalOpen(true);
  };

  const handleClickOutside = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      setIsModalOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [])

  useEffect(() => {

    if (isModalOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    return () => document.body.classList.remove("no-scroll");
  }, [isModalOpen]);

  return (
    <div className="relative" style={{
      display: "flex",
      flexDirection: "column",
      gap: "10px"
    }}>
      <Hero handleClickBuy={handleBuy} handleClickSell={handleSell} selectedPrice={selectedPrice} />
      

      <div className="grid">
        {prices.map((item, i) => (
          <PriceCard
            key={i}
            title={item.title}
            price={item.price}
            siteUrl={item.url}
            isSelected={i === selectedIndex}
            actionType={actionType}
            handleClick={handlGetBestPrice} // pass BUY/SELL state
          />
        ))}
      </div>

      {
        isModalOpen && (
          <div style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(2px)"
          }} >

            <div ref={modalRef} >
              <BetterPriceForm setIsModalOpen={setIsModalOpen}  />
            </div>

          </div>
        )
      }
    </div>
  );
}
