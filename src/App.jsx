import { Nav } from './components/Nav'
import { Aside } from './components/Aside'
import { Dashboard } from './components/Dashboard';
import { Transactions } from './pages/TransactionsPage';
import { Routes, Route } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [burgerIsOpen, setBurgerIsOpen] = useState(false);
  const [transactions, setTransactions] = useState([{
    id: '1',
    date: '16-09-2007',
    type: '1',
    category: '1',
    amount: '2000',
    description: 'sample description'
  }]);

  const handleOpen = () => {
    !burgerIsOpen ? setBurgerIsOpen(true) : setBurgerIsOpen(false);
  }

  return (
    <>
      <Routes>
        <Route index element={<Dashboard handleOpen={handleOpen} burgerIsOpen={burgerIsOpen} setBurgerIsOpen={setBurgerIsOpen} transactions={transactions} />} />
        <Route path="transactions" element={<Transactions
          handleOpen={handleOpen} burgerIsOpen={burgerIsOpen} setBurgerIsOpen={setBurgerIsOpen}
          setTransactions={setTransactions}
        />} />
      </Routes>
    </>

  )
}

export default App
