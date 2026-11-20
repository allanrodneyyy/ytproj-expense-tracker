import axios from "axios";
import { Children, useRef, useState } from "react";
import { check_amount } from "../../utils/check_amount";
import { ErrorHandler } from "../Error/ErrorHandler";
import { Toast } from "../../utils/Toast";
import { Flip, ToastContainer } from "react-toastify";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

function MonthlyBudget() {
  const [monthlyBudget, setMonthlyBudget] = useState(0);
  const [isValidNumber, setIsValidNumber] = useState(true);
  const [isServerError, setIsServerError] = useState(false);
  const [serverMessage, setServerMessage] = useState('');
  const toast = new Toast();


  //Simple validation for amount
  const handleOnChange = (e) => {
    const numberValue = check_amount(e.target.value);
    setMonthlyBudget(numberValue);
    setIsValidNumber(true);
  }


  //Research on how to get the status code on response.
  const handleSaveBudget = async () => {
    if (monthlyBudget === '' || Number(monthlyBudget) === 0)
      return setIsValidNumber(false);

    try {
      const response = await axios.post('/api/goals/save_budget', { budget: monthlyBudget });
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

      <div className="space-y-0.5">
        <label for="budget" className="text-sm font-semibold">Budget Amount</label>
        <input className="w-full border border-gray-100 bg-gray-100 py-1.5 px-2 rounded-lg text-sm"
          type="text" name="" id="budget" min={0} max={99999} inputMode="numeric"
          // ref={budgetRef}
          onChange={handleOnChange}
          value={monthlyBudget}
        />
        {!isValidNumber && <p className="text-xs text-red-500">Please enter budget</p>}

      </div>

      <div className="space-y-1 flex flex-col">
        <label for="spent_progress" className="text-sm  text-gray-500">Spent this month</label>
        <progress className="w-full" id="spent_progress" value="0" max="100"> 32% </progress>
        <div className="space-y-0.5 flex justify-between text-gray-500 text-xs">
          <p>0% used</p>
          <p>10000 remaining</p>
        </div>
      </div>
      <div>
        <button type="submit" className={`flex items-center justify-center gap-2 text-xs sm:text-sm p-2 font-semibold border border-gray-400 w-full rounded-lg bg-black text-white`} onClick={handleSaveBudget} >
          <IoMdCheckmarkCircleOutline size={22} />
          Save Budget
        </button>
      </div>
      {isServerError && <ErrorHandler serverMessage={serverMessage} />}


    </section >
  )
}


export default MonthlyBudget;