import convert_amount from '../../../utils/convert_amount'
import {
  Chart as ChartJS,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Colors
} from 'chart.js'
import { Pie } from 'react-chartjs-2'
ChartJS.register(
  ArcElement,
  Title,
  Tooltip,
  Colors,
  Legend
)

function ExpenseDistribution({ expenseDistribution }) {
  const labels = expenseDistribution.map((category) => category.name)

  const data = {
    labels,
    datasets: [{
      data: expenseDistribution.map(category => convert_amount(category.amount))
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
    <div className="h-75">
      <Pie options={options} data={data} />
    </div>
  )
}


export default ExpenseDistribution;