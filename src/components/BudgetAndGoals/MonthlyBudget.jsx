import axios from "axios";
import { Children, useEffect, useRef, useState } from "react";
import { check_amount } from "../../utils/check_amount";
import { ErrorHandler } from "../Error/ErrorHandler";
import { Toast } from "../../utils/Toast";
import { Flip, ToastContainer } from "react-toastify";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { useFormStatus } from "react-dom";
import { get_percentage } from "../../utils/get_percentage";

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
        axios.get('/api/goals/'),
        axios.get('/api/transactions/expenses')]);

      setMoneySpent(expenses);
      setMonthlyBudget(data);
    }
    fetchBudget();
  }, [])


  //Simple validation for amount
  const handleOnChange = (e) => {
    const numberValue = check_amount(e.target.value);
    setMonthlyBudget(numberValue);
    setIsValidNumber(true);
  }


  //Research on how to get the status code on response.
  async function saveBudget(e) {
    e.preventDefault();
    const formData = new FormData(e.target)
    const { budget } = Object.fromEntries(formData);

    if (budget === '' || Number(budget) === 0)
      return setIsValidNumber(false);

    try {
      const { data } = await axios.post('/api/goals/save_budget', { budget: budget });
      setMonthlyBudget(data);
      toast.success('Successfully set a new budget');
    } catch (err) {
      setIsServerError(true);
      setServerMessage(err.message);
    }
  }



  return (
    <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5">
      <div>
        <p className="font-semibold">Monthly Budget</p>
        <p className=" text-gray-500">Set and track your monthly spending limit</p>
      </div>

      <form onSubmit={saveBudget} className="flex flex-col gap-2">
        <div className="space-y-5">
          <label for="budget" className="text-sm font-semibold">Budget Amount</label>
          <input className="w-full border border-gray-100 bg-gray-100 py-1.5 px-2 rounded-lg text-sm"
            type="text" name="budget" inputMode="numeric"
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

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Flip}
      />
    </section >
  )
}


export default MonthlyBudget;