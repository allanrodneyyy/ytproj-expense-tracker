import { Dashboard } from './components/Dashboard';
import { Transactions } from './pages/TransactionsPage';
import { Routes, Route } from 'react-router'
import { Fragment, useEffect, useState } from 'react'
import './App.css'
import AnalyticsPage from './pages/AnalyticsPage';
import { Nav } from './components/Nav';
import { Aside } from './components/Aside';
import axios from 'axios';

function App() {
  const [burgerIsOpen, setBurgerIsOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTransactions = async () => {
    const response = await axios.get('/api/transactions');
    setTransactions(response.data);
    setLoading(false);
  }

  useEffect(() => {
    loadTransactions();
  }, [transactions])

  const handleOpen = () => {
    !burgerIsOpen ? setBurgerIsOpen(true) : setBurgerIsOpen(false);
  }


  return (
    <>
      {loading ? <p>Transactions loading</p> :
        <>
          <Nav handleOpen={handleOpen} />
          <div className='flex sm:static relative'>
            <Aside burgerIsOpen={burgerIsOpen} setBurgerIsOpen={setBurgerIsOpen} />
            <Routes>
              <Route index element={<Dashboard transactions={transactions} />} />
              <Route path="transactions" element={<Transactions
                setTransactions={setTransactions}
              />} />
              <Route path="analytics" element={<AnalyticsPage transactions={transactions} />} />
            </Routes>
          </div>
        </>
      }
    </>

  )
}

export default App
