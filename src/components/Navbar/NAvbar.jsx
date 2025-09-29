import React, { useContext } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import arrow_icon from '../../assets/arrow_icon.png'
import {CoinContext} from '../../context/CoinContext'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const { currency, setCurrency } = useContext(CoinContext);

  const currencyHandler = (event) => {
    switch (event.target.value) {
      case 'USD':
        setCurrency({ name: 'USD', symbol: '$' });
        break;
      case 'EUR':
        setCurrency({ name: 'EUR', symbol: '€' });
        break;
      case 'INR':
        setCurrency({ name: 'INR', symbol: '₹' });
        break;
      default:
        setCurrency({ name: 'USD', symbol: '$' });
    }
  };

  return (
    <div className='navbar'>
      <Link to={`/`}>
        <img src={logo} alt="" className='logo' />
      </Link>
      <ul>
        <Link to={'/'}><li>Home</li></Link>
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>
      <div className="nav-right">
        <select value={currency.name} onChange={currencyHandler}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="INR">INR</option>
        </select>
        <button>Sign Up <img src={arrow_icon} alt="" /></button>
      </div>
    </div>
  );
};

export default Navbar; // Fixed: lowercase 'a'