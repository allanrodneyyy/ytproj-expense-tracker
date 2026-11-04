import { Fragment, useState } from "react";

import { RecentTransactions } from "./Dashboard/RecentTransactions";
import { FilterMenu } from "./Dashboard/FilterMenu";
import SmallBoxes from "./Dashboard/SmallBoxes";


export function Dashboard({ transactions, setTimePeriodFilter, setCategoryFilter, setTransactionTypeFilter, timePeriodFilter, filters }) {

  // const MONTH = dayjs().month();

  // const [timePeriodFilter, setTimePeriodFilter] = useState(Number(MONTH));
  // const [categoryFilter, setCategoryFilter] = useState(0);
  // const [transactionTypeFilter, setTransactionTypeFilter] = useState(1);
  const [topCategory, setTopCategory] = useState([])

  // const filters = {
  //   time: timePeriodFilter,
  //   category: categoryFilter,
  //   type: transactionTypeFilter
  // };

  return (
    <Fragment>

      <section className="flex flex-1 flex-col p-10 gap-y-8 bg-gray-50">
        <div className="  flex flex-col gap-y-5 w-full ">
          <div className="">
            <p className="font-bold text-3xl">Dashboard</p>
            <p className="text-gray-500">Welcome back! Here's your final overview.</p>
          </div>

          <FilterMenu
            setTimePeriodFilter={setTimePeriodFilter}
            setTransactionTypeFilter={setTransactionTypeFilter}
            setCategoryFilter={setCategoryFilter}
            timePeriodFilter={timePeriodFilter} />

        </div>

        <SmallBoxes transactions={transactions} setTopCategory={setTopCategory} topCategory={topCategory} />


        <div className="grid grid-rows-1 sm:flex sm:flex-col gap-y-5 p-5 
        border-gray-300 border rounded-xl shadow-sm bg-white h-full">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold">Recent Transactions</p>
              <p className="text-gray-500">Your latest financial activities</p>
            </div>
          </div>
          <RecentTransactions transactions={transactions} filters={filters} />
        </div>
      </section>

      {/* <div className='flex sm:static relative'>
        <Aside burgerIsOpen={burgerIsOpen} setBurgerIsOpen={setBurgerIsOpen} />


      </div > */}

    </Fragment >

  )
}