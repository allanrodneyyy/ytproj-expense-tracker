function BudgetAndGoals() {


  return (
    <section className="flex flex-1 flex-col p-10 gap-y-8 bg-gray-50 min-h-screen">
      <div className="  flex flex-col gap-y-5 w-full ">
        <div className="">
          <p className="font-bold text-3xl">Budget & Goals</p>
          <p className="text-gray-500">Track spending and savings targets.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5">
            <div>
              <p className="font-semibold">Monthly Budget</p>
              <p className=" text-gray-500">Set and track your monthly spending limit</p>
            </div>

            <div className="space-y-0.5">
              <label for="budget" className="text-sm font-semibold">Budget Amount</label>
              <input className="w-full border border-gray-100 bg-gray-100 py-1.5 px-2 rounded-lg text-sm" type="text" name="" id="budget" />
            </div>

            <div className="space-y-1 flex flex-col">
              <label for="spent_progress" className="text-sm  text-gray-500">Spent this month</label>
              <progress className="w-full" id="spent_progress" value="0" max="100"> 32% </progress>
              <div className="space-y-0.5 flex justify-between text-gray-500 text-xs">
                <p>0% used</p>
                <p>10000 remaining</p>
              </div>
            </div>
            <button className="text-black text-sm bg-green-400 p-1">Save budget</button>
          </section>

          <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5">
            <div>
              <p className="font-semibold">Category Spending</p>
              <p className="text-sm text-gray-500">Amount spent per category</p>
            </div>
            <div className="border h-75">

            </div>
          </section>

        </div>

      </div>

      {/* <div className="relative min-h-screen space-y-2.5"> */}

      {/* {analyticsNav.map((nav) => {
            return (
              nav.clicked && (
                <div key={nav.id} className="border shadow border-gray-300 rounded-2xl h-1/2">
                  <div className="p-5">
                    <p className="font-semibold">Income vs Expense Trend</p>
                    <p className="text-gray-500">Monthly financial overview</p>
                  </div>
                  <div className="h-[80%]">
                    {nav.component}
                  </div>

                </div>
              )
            )
          })} */}
      {/* </div> */}



    </section>
  )
}


export default BudgetAndGoals;