import { createContext, useEffect, useState } from "react";

const CoinContext = createContext();

const CoinContextProvider = (props) => {
  const [allCoins, setAllCoins] = useState([]);
  const [currency, setCurrency] = useState({
    name: "USD",
    symbol: "$"
  });

  const fetchCoins = async () => {
    const options = {
      method: 'GET',
      headers: { 
        accept: 'application/json', 
        'x-cg-demo-api-key': process.env.REACT_APP_CG_API_KEY  // ✅ masked
      }
    };

    fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`, options)
      .then(res => res.json())
      .then(res => setAllCoins(res))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchCoins();
  }, [currency]);

  const contextValue = {
    allCoin: allCoins, // references the correct state
    currency, 
    setCurrency
  }

  return (
    <CoinContext.Provider value={contextValue}>
      {props.children}
    </CoinContext.Provider>
  )
}

export { CoinContext };
export default CoinContextProvider;
