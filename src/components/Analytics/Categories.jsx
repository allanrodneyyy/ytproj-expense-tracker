import axios from 'axios'
import convert_amount from '../../utils/convert_amount'
import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Colors
} from 'chart.js'
import { useEffect, useState } from 'react'
import { Chart, Pie } from 'react-chartjs-2'

ChartJS.register(
  ArcElement,
  Title,
  Tooltip,
  Colors,
  Legend
)
export function Categories({ transactions }) {

  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    const response = await axios.get('/api/analytics/expense_distribution');
    setCategories(response.data);
  }

  useEffect(() => {
    fetchCategories();
  }, [transactions])

  const labels = categories.map((category) => category.name)

  const data = {
    labels,
    datasets: [{
      data: categories.map(category => convert_amount(category.amount))
    }]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      },
      colors: {
        forceOverride: true
      }
    },
    layout: {
      padding: 30
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5 bg-white">
        <div>
          <p className="font-semibold">Expense Distribution</p>
          <p className=" text-gray-500">Breakdown by category</p>
        </div>
        {categories.length > 0 ?
          <div className="h-75">
            <Pie options={options} data={data} />
          </div>
          :
          <p>No expense recorded</p>
        }
      </section>

      <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5 bg-white">
        <div>
          <p className="font-semibold">Category Spending</p>
          <p className="text-sm text-gray-500">Amount spent per category</p>
        </div>
        <div className="border h-75">

        </div>
      </section>

    </div>
  )
}