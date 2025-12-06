import { useState } from "react";
import { notification } from "antd"
import { createGetBestPrice } from "../services/public";

export default function BetterPriceForm({ handleSuccess }) {
  const [api, contextHolder] = notification.useNotification();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [isLoading, setIsLoading] = useState(false)


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    // console.log(form)
    try {
      setIsLoading(true);
      const response = await createGetBestPrice(form);
      if (response?.success) {
        api.success({ message: "Success!", description: response?.message });
        setForm({ name: "", email: "", phone: "", targetPrice:"" })
        // handleSuccess(response)
      }
    } catch (error) {
      api.error({ message: "Error!", description: error?.response?.data?.message })
    } finally {
      setIsLoading(false);
    }
    
  };

  return (
    <div
      style={{
        width: "350px",
        padding: "25px",
        borderRadius: "16px",
        background: "#fff",
        boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        fontFamily: "Inter, sans-serif"
      }}
    >
      {
        contextHolder
      }
      <h3 style={{ margin: 0, textAlign: "center", fontSize: "22px", fontWeight: 700 }}>
        Get a Better Price
      </h3>

      {/* Toggle Buttons */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          marginBottom: "5px",
        }}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            background: "#007bff",
            color: "#fff",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "600",
            boxShadow: "0 4px 12px rgba(0,123,255,0.3)",
          }}
        >
          Buy
        </button>

        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#f3f3f3",
            color: "#333",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Sell
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={submit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}

      >
        {/* Input Field */}
        <label style={{ fontWeight: 600 }}>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "15px",
          }}
        />

        <label style={{ fontWeight: 600 }}>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "15px",
          }}
        />

        <label style={{ fontWeight: 600 }}>Phone</label>
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "15px",
          }}
        />
        <label style={{ fontWeight: 600 }}>Target Price</label>
        <input
          type="text"
          name="targetPrice"
          placeholder="Target Price"
          onChange={handleChange}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "15px",
          }}
        />

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "#28a745",
            color: "white",
            fontSize: "17px",
            cursor: "pointer",
            fontWeight: 700,
            boxShadow: "0 4px 12px rgba(40,167,69,0.3)",
            transition: "0.2s",
          }}
        >
          {isLoading ? "Submitting..." : "Get the Best Price"}
        </button>
      </form>
    </div>
  );
}
