import React, { useContext, useState, useEffect } from 'react'
import './Coin.css'
import { useParams } from 'react-router-dom'
import { CoinContext } from '../../context/CoinContext.jsx'
import LineChart from '../../components/LineChart/LineChart.jsx'

const Coin = () => {
  const { coinId } = useParams();

  const [coinData, setCoinData] = useState();
  const [historicalData, setHistoricalData] = useState();
  const { currency } = useContext(CoinContext);

  const fetchCoinData = async () => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        'x-cg-demo-api-key': process.env.REACT_APP_CG_API_KEY   // ✅ masked
      }
    };

    fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`,
      options
    )
      .then(res => res.json())
      .then(res => {
        console.log("Coin Data:", res);
        setCoinData(res);
      })
      .catch(err => console.error(err));
  }

  const fetchHistoricalData = async () => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        'x-cg-demo-api-key': process.env.REACT_APP_CG_API_KEY   // ✅ masked
      }
    };

    fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`,
      options
    )
      .then(res => res.json())
      .then(res => setHistoricalData(res))
      .catch(err => console.error(err));
  }

  useEffect(() => {
    fetchCoinData();
    fetchHistoricalData();
  }, [currency, coinId])

  if (coinData && historicalData) {
    return (
      <div className='coin'>
        <div className="coin-name">
          <img src={coinData.image?.large} alt={`${coinData?.name} logo`} />
          <p><b>{coinData?.name} ({coinData?.symbol?.toUpperCase()})</b></p>
        </div>
        <div className="Coin-Chart">
          <LineChart historicalData={historicalData} />
        </div>
        <div className="coin-info">
          <ul>
            <li>Crypto Market Rank</li>
            <li>{coinData?.market_cap_rank}</li>
          </ul>
          <ul>
            <li>Current Price</li>
            <li>
              {currency.symbol}
              {coinData?.market_data?.current_price?.[currency.name]?.toLocaleString() || "N/A"}
            </li>
          </ul>
          <ul>
            <li>Market Cap</li>
            <li>
              {currency.symbol}
              {coinData?.market_data?.market_cap?.[currency.name]?.toLocaleString() || "N/A"}
            </li>
          </ul>
          <ul>
            <li>24 Hour High</li>
            <li>
              {currency.symbol}
              {coinData?.market_data?.high_24h?.[currency.name]?.toLocaleString() || "N/A"}
            </li>
          </ul>
          <ul>
            <li>24 Hour Low</li>
            <li>
              {currency.symbol}
              {coinData?.market_data?.low_24h?.[currency.name]?.toLocaleString() || "N/A"}
            </li>
          </ul>
        </div>
      </div>
    )
  } else {
    return (
      <div className="spinner">
        <div className="spin"></div>
      </div>
    )
  }
}

export default Coin
