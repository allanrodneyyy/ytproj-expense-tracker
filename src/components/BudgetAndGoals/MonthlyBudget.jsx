import axios from "axios";
import { useRef, useState } from "react";

function MonthlyBudget() {
  const [monthlyBudget, setMonthlyBudget] = useState(0);
  const budgetRef = useRef(null);


  const handleSaveBudget = async () => {
    const budgetElem = budgetRef.current.value;

    const response = await axios.post('/api/goals', budgetElem);
    console.log(response.data);
  }

  return (
    <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5">
      <div>
        <p className="font-semibold">Monthly Budget</p>
        <p className=" text-gray-500">Set and track your monthly spending limit</p>
      </div>

      <div className="space-y-0.5">
        <label for="budget" className="text-sm font-semibold">Budget Amount</label>
        <input className="w-full border border-gray-100 bg-gray-100 py-1.5 px-2 rounded-lg text-sm" type="number" name="" id="budget"
          ref={budgetRef}
          value={monthlyBudget}
        />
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