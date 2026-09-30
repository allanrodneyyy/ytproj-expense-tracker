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
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function Overview({ key }) {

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

  const labels = ['June', 'July'];

  const data = {
    labels,
    datasets: [
      {
        label: 'Income',
        data: [120, 10, 150, 10, 20, 30],
        backgroundColor: 'rgba(0,187,119)',
      },
      {
        label: 'Expense',
        data: [20, 30, 50, 10, 50],
        backgroundColor: 'rgba(205,28,24)',

      },
    ],
  };


  return (
    <div className="relative min-h-screen space-y-2.5">
      <div key={key} className="border shadow border-gray-300 rounded-2xl h-1/2">
        <div className="p-5">
          <p className="font-semibold">Income vs Expense Trend</p>
          <p className="text-gray-500">Monthly financial overview</p>
        </div>
        <div className="h-[80%]">
          <Bar options={options} data={data} />
        </div>
      </div>
    </div>
  )
}


export default Overview;