import axios from "axios"

export const createGetBestPrice = async (payload) => {
    const requestUrl = `http://localhost:3001/api/create-bestprice-request`;
    // const requestUrl = `https://stock-price-backend-wyzp.onrender.com/api/create-bestprice-request`;
    try {
        const response = await axios.post(requestUrl, payload, {
            headers: {
                "Content-Type": "application/json"
            }
        })
        return response?.data
    } catch (error) {
        throw error
    }
}