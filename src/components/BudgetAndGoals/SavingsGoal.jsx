function SavingsGoal() {
  return (
    <>
      <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5">
        <div>
          <p className="font-semibold">Savings Goal</p>
          <p className="text-sm text-gray-500">Work towards your financial target</p>
        </div>
        <div className="space-y-0.5">
          <label for="budget" className="text-sm font-semibold">Goal Amount</label>
          <input className="w-full border border-gray-100 bg-gray-100 py-1.5 px-2 rounded-lg text-sm" type="text" name="" id="budget" />
        </div>

        <div className="space-y-1 flex justify-between">
          <label for="spent_progress" className="text-sm  text-gray-500">Current Savings</label>
          <p>Value / Value</p>
        </div>
      </section>


    </>

  )
}


export default SavingsGoal;