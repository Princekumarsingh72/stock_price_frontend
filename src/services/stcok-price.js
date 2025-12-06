import axios from "axios"

export const getStockPriceData = async () => {
    const requestUrl = `http://localhost:3001/api/fake-data`;
    // const requestUrl = `https://stock-price-backend-wyzp.onrender.com/api/fake-data`;

    try {
        const response = await axios.get(requestUrl, {
            headers: {
                "Content-Type": "application/json"
            }
        });
        return response?.data
    } catch (error) {
        throw Error
    }
}