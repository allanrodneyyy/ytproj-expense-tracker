import MonthlyBudget from "../components/BudgetAndGoals/MonthlyBudget";
import SavingsGoal from "../components/BudgetAndGoals/SavingsGoal";
import { Flip, ToastContainer } from "react-toastify";

function BudgetAndGoals() {
  return (
    <section className="flex flex-1 flex-col p-10 gap-y-8 bg-gray-50 min-h-screen">
      <div className="  flex flex-col gap-y-5 w-full ">
        <div className="">
          <p className="font-bold text-3xl">Budget & Goals</p>
          <p className="text-gray-500">Track spending and savings targets.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <MonthlyBudget />
          <SavingsGoal />
        </div>

      </div>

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

    </section>
  )
}


export default BudgetAndGoals;