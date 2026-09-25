import { Dashboard } from './components/Dashboard';
import { Transactions } from './pages/TransactionsPage';
import { Routes, Route } from 'react-router'
import { useState } from 'react'
import './App.css'
import AnalyticsPage from './pages/AnalyticsPage';
import { Nav } from './components/Nav';
import { Aside } from './components/Aside';

function App() {
  const [burgerIsOpen, setBurgerIsOpen] = useState(false);
  const [transactions, setTransactions] = useState(null);

  const handleOpen = () => {
    !burgerIsOpen ? setBurgerIsOpen(true) : setBurgerIsOpen(false);
  }


  return (
    <>

      <Nav handleOpen={handleOpen} />

      <div className='flex sm:static relative'>
        <Aside burgerIsOpen={burgerIsOpen} setBurgerIsOpen={setBurgerIsOpen} />

        <Routes>
          <Route index element={<Dashboard handleOpen={handleOpen} burgerIsOpen={burgerIsOpen} setBurgerIsOpen={setBurgerIsOpen} transactions={transactions} />} />
          <Route path="transactions" element={<Transactions
            handleOpen={handleOpen} burgerIsOpen={burgerIsOpen} setBurgerIsOpen={setBurgerIsOpen}
            setTransactions={setTransactions}
          />} />
          <Route path="analytics" element={<AnalyticsPage />} />
        </Routes>
      </div>

    </>

  )
}

export default App
