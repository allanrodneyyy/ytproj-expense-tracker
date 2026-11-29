import { Dashboard } from './components/Dashboard';
import { Transactions } from './pages/TransactionsPage';
import { Routes, Route } from 'react-router'
import { useEffect, useState } from 'react'
import dayjs from "dayjs";
import './App.css'
import AnalyticsPage from './pages/AnalyticsPage';
import { Nav } from './components/Nav';
import { Aside } from './components/Aside';
import axios from 'axios';
import BudgetAndGoals from './pages/BudgetAndGoals';
import SettingsPage from './pages/SettingsPage';

function App() {
  const [burgerIsOpen, setBurgerIsOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  //Use for Aside component
  const [navigationId, setNavigationId] = useState(JSON.parse(localStorage.getItem('navigationId')) || 0);
  //For filtering data
  const MONTH = dayjs().month();
  const [timePeriodFilter, setTimePeriodFilter] = useState(Number(MONTH));
  const [categoryFilter, setCategoryFilter] = useState(0);
  const [transactionTypeFilter, setTransactionTypeFilter] = useState(1);

  const loadTransactions = async () => {
    try {
      const response = await axios.get('/api/transactions/recent_transaction', {
        params: {
          start: dayjs().month(Number(timePeriodFilter)).startOf('month').format('YYYY-MM-DD'),
          end: dayjs().month(Number(timePeriodFilter)).endOf('month').format('YYYY-MM-DD'),
          category: categoryFilter,
          type: transactionTypeFilter
        }
      });
      if (response.statusText === 'OK')
        setLoading(false);

      setTransactions(response.data);
    } catch (err) {
      throw new Error('Invalid dashboard request');
    }

  }

  useEffect(() => {
    loadTransactions();
  }, [transactionTypeFilter, categoryFilter, timePeriodFilter])

  const handleOpen = () => {
    !burgerIsOpen ? setBurgerIsOpen(true) : setBurgerIsOpen(false);
  }


  return (
    <>
      <Nav handleOpen={handleOpen} />
      <div className='flex sm:static relative'>
        <Aside burgerIsOpen={burgerIsOpen} setBurgerIsOpen={setBurgerIsOpen} setNavigationId={setNavigationId} navigationId={navigationId} />
        <Routes>
          <Route index element={<Dashboard transactions={transactions} setTimePeriodFilter={setTimePeriodFilter}
            timePeriodFilter={timePeriodFilter}
            setCategoryFilter={setCategoryFilter}
            setTransactionTypeFilter={setTransactionTypeFilter}
            loading={loading} setLoading={setLoading} />}
          />
          <Route path="transactions" element={<Transactions
            setTransactions={setTransactions} loadTransactions={loadTransactions}
          />} />
          <Route path="analytics" element={<AnalyticsPage transactions={transactions} />} />
          <Route path="budget" element={<BudgetAndGoals />} />
          <Route path="settings" element={<SettingsPage />} />
        </Routes>
      </div>
    </>

  )
}

export default App
