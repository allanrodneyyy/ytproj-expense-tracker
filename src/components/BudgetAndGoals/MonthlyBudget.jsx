import axios from "axios";
import { useEffect, useState } from "react";
import { check_amount } from "../../utils/check_amount";
import { Toast } from "../../utils/Toast";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { useFormStatus } from "react-dom";
import { get_percentage } from "../../utils/get_percentage";
import convert_amount from "../../utils/convert_amount";

function MonthlyBudget() {
  const [monthlyBudget, setMonthlyBudget] = useState('');
  const [isValidNumber, setIsValidNumber] = useState(true);
  const [moneySpent, setMoneySpent] = useState(0);
  const { pending, data } = useFormStatus();
  const toast = new Toast();


  //UseEffect to get budget in the backend
  useEffect(() => {
    const fetchBudget = async () => {
      const [{ data }, { data: { expenses } }] = await Promise.all([
        axios.get('/api/budget/'),
        axios.get('/api/transactions/expenses')]);

      setMoneySpent(convert_amount(expenses));
      setMonthlyBudget(convert_amount(data));
    }
    fetchBudget();
  }, [])


  //Simple validation for amount
  const handleOnChange = (e) => {
    const numberValue = check_amount(e.target.value);
    setMonthlyBudget(convert_amount(numberValue));
    setIsValidNumber(true);
  }


  //Research on how to get the status code on response.
  async function saveBudget(e) {
    e.preventDefault();
    const formData = new FormData(e.target)
    const { budget } = Object.fromEntries(formData);

    if (budget === '' || Number(budget) < 1)
      return setIsValidNumber(false);

    try {
      const { data } = await axios.post('/api/budget/save_budget', { budget: budget });
      setMonthlyBudget(data);
      toast.success('Successfully set a new budget');
    } catch (err) {
      setServerMessage(err.message);
    }
  }



  return (
    <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5 bg-white">
      <div>
        <p className="font-semibold">Monthly Budget</p>
        <p className=" text-gray-500">Set and track your monthly spending limit</p>
      </div>

      <form onSubmit={saveBudget} className="flex flex-col gap-2">
        <div className="space-y-5">
          <label for="budget" className="text-sm font-semibold">Budget Amount
            <span className="text-sm font-normal text-gray-400 m-2">(Please add budget in cents)</span>
          </label>
          <input className="w-full border border-gray-100 bg-gray-100 py-1.5 px-2 rounded-lg text-sm"
            type="text" name="budget" inputMode="numeric"
            placeholder="0.00"
            // ref={budgetRef}
            onChange={handleOnChange}
            value={monthlyBudget}
          />
          {!isValidNumber && <p className="text-xs text-red-500">Please enter budget</p>}
        </div>

        <div className="space-y-2 flex flex-col">
          <div className="flex justify-between items-center">
            <label for="spent_progress" className="text-sm  text-gray-500">Spent this month</label>
            <p className="font-semibold text-sm">{moneySpent} / {monthlyBudget}</p>
          </div>
          <progress className="w-full rounded-2xl" id="spent_progress" value={moneySpent} max={monthlyBudget}> </progress>
          <div className="space-y-0.5 flex justify-between text-gray-500 text-xs">
            <p>{get_percentage(moneySpent, monthlyBudget)}% used</p>
            <p>₱{(monthlyBudget - moneySpent)} remaining</p>
          </div>
        </div>
        <div>
          <button type="submit" className={`flex items-center justify-center gap-2 text-xs sm:text-sm p-2 font-semibold border border-gray-400 w-full rounded-lg bg-black text-white hover:cursor-pointer`}
            disabled={pending}>
            <IoMdCheckmarkCircleOutline size={22} />
            {pending ? 'Submitting' : 'Save Budget'}
          </button>
        </div>
      </form >

    </section >
  )
}


export default MonthlyBudget;