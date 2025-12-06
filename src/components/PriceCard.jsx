

import "./PriceCard.css";

export default function PriceCard({ title, price,siteUrl, isSelected, actionType, handleClick }) {

  return (
    <div className={`card 
      ${isSelected && actionType === "buy" ? "buy-selected" : ""} 
      ${isSelected && actionType === "sell" ? "sell-selected" : ""}
    `}>
      <p>{title}</p>
      <h2 className="price">Rs. {price}</h2>
      <button style={{ marginTop: "5px" , padding:"5px", textAlign:"center", borderRadius:"5px"}} type="button" onClick={() => window.open(siteUrl, "_blank")}>Continue</button>
      <button style={{ marginTop: "5px" , padding:"5px", textAlign:"center", borderRadius:"5px"}}>Get a better price to <b onClick={handleClick} style={{ cursor: "pointer" }} >Buy</b> or <b onClick={handleClick} style={{ cursor: "pointer" }}>Sell</b></button>
    </div>
  );
}
