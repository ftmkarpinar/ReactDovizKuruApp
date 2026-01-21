import { useState } from 'react';
import '../css/Currency.css'
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import axios from 'axios';

let BASE_URL = 'https://api.freecurrencyapi.com/v1/latest';
let API_KEY = 'fca_live_cDPYaJj8qHfwuxv9HeMURCK0nTyYoeUsPgRhuOb3';

function Currency() {

    const [amount, setAmount] = useState();
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('TRY');
    const [result, setResult] = useState();

    const exchange = async () => {
        const response = await axios.get(`${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`);
        const result = (response.data.data[toCurrency] * amount).toFixed(2);
        setResult(result);
    }

    const swapCurrencies = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    }

  return (
    <div className='currency-div'>
        <div style={{backgroundColor:'rgba(199, 108, 23, 0.79)', color:'white', width:'100%', textAlign:'center'}}>
            <h3>React İle Döviz Kuru Hesaplama</h3>
        </div>
        
        <div style={{marginTop:'20px'}}>
            <input 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            type="number" className='amount' />

        <select 
            onChange={(e) => setFromCurrency(e.target.value)} 
            value={fromCurrency} 
            className='from-currency-option'
        >
            <option>USD</option>
            <option>EUR</option>
            <option>TRY</option>
            <option>JPY</option>
            <option>CAD</option>
        </select>

        <button onClick={swapCurrencies} style={{border:'none', backgroundColor:'transparent', cursor:'pointer'}}>
             <FaArrowRightArrowLeft style={{fontSize: '20px', color: '#ffffffff', margin: '5px', marginTop:'10px'}}/>
        </button>

        <select 
            onChange={(e) => setToCurrency(e.target.value)} 
            value={toCurrency}
            className='to-currency-option'
        >
            <option>TRY</option>
            <option>EUR</option>
            <option>USD</option>
            <option>JPY</option>
            <option>CAD</option>
        </select>

        <input value={result} onChange={(e) => setResult(e.target.value)} type='number' className='result'/>
        </div>
        <div>
            <button onClick={exchange} className="button" style={{verticalAlign:'middle'}}><span>Çevir </span>
            </button>
        </div>
    </div>
  )
}

export default Currency