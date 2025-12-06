import "./Hero.css";

export default function Hero({handleClickBuy, handleClickSell, selectedPrice}) {
  return (
    <div className="hero" style={{
      borderBottomLeftRadius:"10px",
      borderBottomRightRadius:"10px",
      marginBottom:"10px"
    }}>
      <h1>Rs. {selectedPrice}</h1>
      <p>NSE India Unlisted Stock Price</p>

      <div className="hero-buttons">
        <button className="active" onClick={handleClickBuy}>Buy</button>
        <button onClick={handleClickSell}>Sell</button>
      </div>
    </div>
  );
}
