import convert_amount from '../../../utils/convert_amount'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Colors
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Colors,
  Legend
)


function CategorySpending({ categorySpending }) {
  const labels = categorySpending.map((category) => category.name)

  const data = {
    labels,
    datasets: [{
      data: categorySpending.map(category => convert_amount(category.amount)),
      backgroundColor: '#0096FF'
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
      legend: false,
    },
    layout: {
      padding: 30
    }
  };


  return (
    <div className="h-75">
      <Bar options={options} data={data} />
    </div>
  )
}


export default CategorySpending;