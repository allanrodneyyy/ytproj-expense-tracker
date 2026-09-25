import { Fragment, useEffect, useState } from "react";
import { Nav } from "./Nav";
import { Aside } from "./Aside";
import { IoIosTrendingUp, IoIosTrendingDown } from "react-icons/io";
import { SlWallet } from "react-icons/sl";
import { TbCategory } from "react-icons/tb";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { RecentTransactions } from "./Dashboard/RecentTransactions";
import { FilterMenu } from "./Dashboard/FilterMenu";


export function Dashboard({ handleOpen, burgerIsOpen, setBurgerIsOpen, transactions }) {

  const [timePeriodFilter, setTimePeriodFilter] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState(0);
  const [transactionTypeFilter, setTransactionTypeFilter] = useState(1);

  const filters = {
    time: timePeriodFilter,
    category: categoryFilter,
    type: transactionTypeFilter
  };

  // useEffect(() => {
  //   const filters = {
  //     time: timePeriodFilter,
  //     category: categoryFilter,
  //     type: transactionTypeFilter
  //   };

  // }, [transactions]);

  return (
    <Fragment>
      <Nav handleOpen={handleOpen} />

      <div className='flex sm:static relative'>
        <Aside burgerIsOpen={burgerIsOpen} setBurgerIsOpen={setBurgerIsOpen} />

        <section className="flex flex-1 flex-col p-10 gap-y-8 bg-gray-50">
          <div className="  flex flex-col gap-y-5 w-full ">
            <div className="">
              <p className="font-bold text-3xl">Dashboard</p>
              <p className="text-gray-500">Welcome back! Here's your final overview.</p>
            </div>

            <FilterMenu
              setTimePeriodFilter={setTimePeriodFilter}
              setTransactionTypeFilter={setTransactionTypeFilter}
              setCategoryFilter={setCategoryFilter} />

          </div>

          <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 grid-cols-2 gap-5
              text-xs md:text-sm">
            <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
              <div className="flex justify-between mb-5 items-center">
                <p className="font-semibold text-sm">Total Income</p>
                <IoIosTrendingUp color="green" />
              </div>
              <p className="text-green-600 font-bold">$500</p>
            </div>
            <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
              <div className="flex justify-between mb-5 items-center">
                <p className="font-semibold text-sm">Total Expense</p>
                <IoIosTrendingDown color="red" />
              </div>
              <p className="text-red-600 font-bold">$500</p>
            </div>

            <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
              <div className="flex justify-between mb-5 items-center">
                <p className="font-semibold text-sm">Balance</p>
                <SlWallet color="blue" />
              </div>
              <p className="text-blue-600 font-bold">$500</p>
            </div>

            <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
              <div className="flex justify-between mb-5 items-center">
                <p className="font-semibold ">Top Category</p>
                <TbCategory color="purple" />
              </div>
              <p className="text-purple-600 font-bold">$500</p>
            </div>

            <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
              <div className="flex justify-between mb-5 items-center">
                <p className="font-semibold text-sm">Avg. Daily Spend</p>
                <HiOutlineCurrencyDollar color="red" />
              </div>
              <p className="text-orange-600 font-bold">$500</p>
            </div>
          </div>


          <div className="flex flex-col gap-y-5 p-5 
        border-gray-300 border rounded-xl shadow-sm bg-white h-full">
            <div className="flex items-center justify-between">
              <div>
                <p>Recent Transactions</p>
                <p className="text-gray-500">Your latest financial activities</p>
              </div>
              <p className="border p-2 shadow border-gray-300 rounded-lg">Today</p>
            </div>

            <RecentTransactions transactions={transactions} filters={filters} />

          </div>
        </section>
      </div >

    </Fragment >

  )
}