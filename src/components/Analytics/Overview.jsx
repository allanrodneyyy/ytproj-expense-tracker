import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  plugins,
  layouts,
} from 'chart.js'
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2'
import convert_amount from '../../utils/convert_amount';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function Overview({ transactions }) {
  const [viewId, setViewId] = useState('daily');
  const [income, setIncome] = useState([])
  const [expense, setExpense] = useState([])
  const [incomeDaily, setIncomeDaily] = useState([]);
  let holder = [];


  const handleOverview = (e) => {
    setViewId(e.target.id);
  }

  useEffect(() => {
    if (viewId === 'monthly')
      handleMonthlyView();

    if (viewId === 'daily')
      handleDailyView();
  }, [viewId, transactions]);


  const handleMonthlyView = async () => {
    try {
      const response = await axios.get('/api/analytics/monthly');
      const { income, expense } = response.data;
      setIncome(income);
      setExpense(expense);
    } catch (err) {
      throw new Error('Invalid Request');
    }
  }


  const handleDailyView = async () => {
    try {
      const response = await axios.get('/api/analytics/daily');
      if (response.statusText === 'OK')
        displayDailyReport(response.data);
    } catch {
      throw new Error('Invalid daily overview request');
    }
  }

  function displayDailyReport(datas) {
    let holder = [];
    const DATE_NOW = dayjs().format('YYYY-MM-DD');
    const FILTER_END_DATE = dayjs(DATE_NOW).daysInMonth();
    for (let index = 0; index < Number(FILTER_END_DATE); index++) {
      let incomeHolder = 0;
      let expenseHolder = 0;
      const FILTER_START_DATE = dayjs().date(index).add(1, 'day').format('YYYY-MM-DD');

      datas.filter((data) => {
        if (data.date === FILTER_START_DATE && Number(data.type) === 1)
          incomeHolder += Number(data.amount);
        else if (data.date === FILTER_START_DATE && Number(data.type) === 2)
          expenseHolder += Number(data.amount);
      });

      const finder = holder.find((x) => x.date === FILTER_START_DATE);

      //If the date is exisiting in holder, not pushing but adding the amount.
      if (!finder) {
        holder[FILTER_START_DATE] = {
          income: incomeHolder,
          expense: expenseHolder
        }
      } else {
        if (Number(finder.type) === 1)
          finder.income = Number(incomeHolder)
        else
          finder.expense = Number(expenseHolder)
      }
    }

    setIncomeDaily(holder);
  }

  //Options for the Bar chart
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      },
    },
    layout: {
      padding: 30
    }
  };
  //Label for the bar chart
  const labels = viewId === 'monthly' ? [dayjs().format('MMMM')] : Object.keys(incomeDaily);
  //Data, datasets for the barchart
  const data = {
    labels,
    datasets: [
      {
        label: 'Income',
        data: viewId === 'monthly' ? [convert_amount(income)] : Object.values(incomeDaily).map((data) => convert_amount(data.income)),
        backgroundColor: 'rgba(0,187,119)',
      },
      {
        label: 'Expense',
        data: viewId === 'monthly' ? [convert_amount(expense)] : Object.values(incomeDaily).map((data) => convert_amount(data.expense)),
        backgroundColor: 'rgba(205,28,24)',
      }
    ],
  };




  return (
    <div className="relative h-1/2 space-y-2.5 ">
      <div className="sm:h-full h-full border shadow border-gray-300 rounded-2xl bg-white">
        <div className="p-5 flex justify-between items-center flex-wrap gap-2">
          <div>
            <p className="font-semibold">Income vs Expense Trend</p>
            <p className="text-gray-500">Monthly financial overview</p>
          </div>
          <div className='flex items-center bg-gray-200 p-1 rounded-2xl shadow'>
            <p className={`rounded-2xl px-3 py-1 border-gray-300 
              ${viewId === 'daily' ? 'bg-white' : 'bg-gray-200'}`}
              id={'daily'} onClick={handleOverview}>
              Daily
            </p>
            <p className={`px-3 py-1 border-gray-300 rounded-2xl 
              ${viewId === 'monthly' ? 'bg-white' : 'bg-gray-200'}`}
              id={'monthly'} onClick={handleOverview}>
              Monthly
            </p>
          </div>

        </div>
        <div className="h-[80%]">
          {transactions.length > 0 ? <Bar options={options} data={data} />
            : <p>No transactions so far this month</p>
          }
        </div>
      </div>
    </div>
  )
}


export default Overview;