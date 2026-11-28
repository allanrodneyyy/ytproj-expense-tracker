import axios from 'axios';
import { useEffect, useState } from 'react';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Toast } from '../../utils/Toast';
import { check_amount } from '../../utils/check_amount';
import { get_percentage } from '../../utils/get_percentage';
import { ErrorHandler } from '../Error/ErrorHandler';
import convert_amount from '../../utils/convert_amount';

function SavingsGoal() {

  const [goal, setGoal] = useState('');
  const [savings, setSavings] = useState(0);
  const [isValidNumber, setIsValidNumber] = useState(true);
  const [isServerError, setIsServerError] = useState(null);
  const toast = new Toast();

  useEffect(() => {
    const fetchData = async () => {
      const [{ data }, { data: { savings } }] = await Promise.all([
        axios.get('/api/savings/'),
        axios.get('/api/transactions/savings')]);

      setGoal(convert_amount(data));
      setSavings(convert_amount(savings));
    }

    fetchData();
  }, [])

  const handleOnChange = (e) => {
    const savings = e.target.value;

    const checkedSavings = check_amount(savings);
    setGoal(convert_amount(checkedSavings));
    setIsValidNumber(true);
  }

  const handleKeyUp = async (e) => {
    const goalAmountValue = e.target.value;

    if (goalAmountValue === '' || Number(goalAmountValue) < 1)
      return setIsValidNumber(false);

    try {
      const response = await axios.post('/api/savings/save_savings', { savings: goalAmountValue });
      setGoal(response.data);
      toast.success('Savings is set successfully');
    } catch (err) {
      setIsServerError({ err: err, text: 'in saving your goal' });
    }
  }

  return (
    <>
      <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5 bg-white">
        <div>
          <p className="font-semibold">Savings Goal</p>
          <p className=" text-gray-500">Work towards your financial target</p>
        </div>
        <div className="flex flex-col gap-2">
          <label for="budget" className="text-sm font-semibold">Goal Amount
            <span className="text-sm font-normal text-gray-400 m-2">(Please add goal in cents)</span>
          </label>
          <input className="w-full border border-gray-100 bg-gray-100 py-1.5 px-2 rounded-lg text-sm"
            type="text" name="" id="budget" inputMode='numeric'
            value={goal}
            onBlur={handleKeyUp}
            onChange={handleOnChange} />
          {!isValidNumber && <p className="text-xs text-red-500">Please enter valid goal</p>}
        </div>

        <div className="space-y-1 flex justify-between">
          <label for="spent_progress" className="text-sm  text-gray-500">Current Savings</label>
          <p className="font-semibold text-sm">{savings} / {goal}</p>
        </div>

        <div className='w-full flex justify-center'>
          <div className='w-1/6'>
            <CircularProgressbar
              value={savings}
              maxValue={goal}
              text={`${get_percentage(savings, goal)}%`}
              styles={{
                // Customize the root svg element
                root: {},
                // Customize the path, i.e. the "completed progress"
                path: {
                  // Path color
                  stroke: `rgba(0, 150, 255)`,
                  // Whether to use rounded or flat corners on the ends - can use 'butt' or 'round'
                  strokeLinecap: 'round',
                  // Customize transition animation
                  transition: 'stroke-dashoffset 0.5s ease 0s',
                },
                // Customize the circle behind the path, i.e. the "total progress"
                trail: {
                  // Trail color
                  stroke: '#d6d6d6',
                  // Whether to use rounded or flat corners on the ends - can use 'butt' or 'round'
                  strokeLinecap: 'butt',
                  // Rotate the trail
                  transform: 'rotate(0.25turn)',
                  transformOrigin: 'center center',
                },
                // Customize the text
                text: {
                  // Text color
                  fill: 'black',
                  // Text size
                  fontSize: '25px',
                  // Text bold
                  fontStyle: 'bold',
                },
                // Customize background - only used when the `background` prop is true
                background: {
                  fill: '#3e98c7',
                },

              }}
            />

          </div>
        </div>

        {isServerError && <ErrorHandler isServerError={isServerError} />}
      </section>



    </>

  )
}


export default SavingsGoal;