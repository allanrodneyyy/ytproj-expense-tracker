import axios from "axios";
import { useRef, useState } from "react";
import { check_amount } from "../../utils/check_amount";

function MonthlyBudget() {
  const [monthlyBudget, setMonthlyBudget] = useState(0);
  const [isValidNumber, setIsValidNumber] = useState(true);


  //Simple validation for amount
  const handleOnChange = (e) => {
    const numberValue = check_amount(e.target.value);
    setMonthlyBudget(numberValue);
  }


  //Research on how to get the status code on response.
  const handleSaveBudget = async () => {

    // try {
    //   const response = await axios.post('/api/goals/save_budget', { budget: budgetElem });

    //   if (response.status === 201)
    //     console.log(response.data);
    // } catch (err) {
    //   console.log(err.message);
    // }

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
        {!isValidNumber && <p className="text-xs text-red-500">Please enter whole number</p>}
      </div>

      <div className="space-y-1 flex flex-col">
        <label for="spent_progress" className="text-sm  text-gray-500">Spent this month</label>
        <progress className="w-full" id="spent_progress" value="0" max="100"> 32% </progress>
        <div className="space-y-0.5 flex justify-between text-gray-500 text-xs">
          <p>0% used</p>
          <p>10000 remaining</p>
        </div>
      </div>
      <button className="text-black text-sm bg-green-400 p-1" onClick={handleSaveBudget}>Save budget</button>
    </section>
  )
}


export default MonthlyBudget;