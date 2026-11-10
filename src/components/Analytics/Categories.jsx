import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { useEffect } from 'react'
import { Pie } from 'react-chartjs-2'

ChartJS.register(
  ArcElement,
  Title,
  Tooltip,
  Legend
)

export function Categories({ transactions }) {


  const labels = ['Salary']

  const data = {
    labels,
    datasets: [{
      label: 'Total',
      data: [10, 20]
    }]
  }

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

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5">
        <div>
          <p className="font-semibold">Expense Distribution</p>
          <p className=" text-gray-500">Breakdown by category</p>
        </div>
        <div className="border h-75">
          <Pie options={options} data={data} />
        </div>
      </section>

      <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5">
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