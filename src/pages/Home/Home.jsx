import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { CoinContext } from '../../context/CoinContext' // Fixed: named import
import { Link } from'react-router-dom'


const Home = () => {
  const { allCoin, currency } = useContext(CoinContext); // Fixed: allCoin (capital C)
  const [displayedCoins, setDisplayedCoins] = useState([]); 
  const [input , setinput] = useState('');
  const inputHandler = (event) => {
    setinput(event.target.value);
    if(event.target.value === '') {
      setDisplayedCoins(allCoin);
    }
  }
  const searchHandler = async (event) => {
    event.preventDefault();
    const coins = await allCoin.filter((item)=>{
      return item.name.toLowerCase().includes(input.toLowerCase())
    })
    setDisplayedCoins(coins);
  }

  useEffect(() => {
    if (allCoin) {
      setDisplayedCoins(allCoin)
    }
  }, [allCoin])

  // Add loading state
  if (!allCoin || allCoin.length === 0) {
    return (
      <div className='home'>
        <div className="hero">
          <h1>Largest <br />Crypto Marketplace</h1>
          <p>Loading cryptocurrency data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className='home'>
      <div className="hero">
        <h1>Largest <br />Crypto Marketplace</h1>
        <p>Welcome to the worlds largest cryptocurrency marketplace. Sign up to explore more about us</p>
        <form onSubmit={searchHandler}>
          <input onChange={inputHandler} list='coinlist' value={input} type="text" placeholder='Search Crypto...' required/>
          <datalist id='coinlist'>
            {allCoin.map((item, index) => (
              <option key={index} value={item.name}></option>
            ))}

          </datalist>
          <button type="submit">Search</button>
        </form>
      </div>
      
      <div className="crypto-table">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p style={{textAlign:"center"}}>24H Change</p>
          <p className='marketcap'>Market Cap</p>
        </div>
        
        {displayedCoins.slice(0,10).map((item, index) => (
          <Link to={`/coin/${item.id}`} className="table-layout" key={item.id || index}>
            <p>{item.market_cap_rank}</p>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img src={item.image} alt={item.name} style={{ width: '25px', height: '25px', marginRight: '10px' }} />
              <p>{item.name} - {item.symbol?.toUpperCase()}</p>
            </div>
            <p>{currency.symbol}{item.current_price?.toLocaleString()}</p>
            <p 
              className={item.price_change_percentage_24h > 0 ? 'green' : 'red'}
              style={{ textAlign: 'center' }}
            >
              {item.price_change_percentage_24h?.toFixed(2)}%
            </p>
            <p className='marketcap'>{currency.symbol}{item.market_cap?.toLocaleString()}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home