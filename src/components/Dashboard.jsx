import { Fragment, useEffect, useRef, useState } from "react";
import { Nav } from "./Nav";
import { Aside } from "./Aside";
import { MdKeyboardArrowDown } from "react-icons/md";
import { CategorySelection } from "./Dashboard/CategorySelection";
import { TimePeriodSelection } from "./Dashboard/TimePeriodSelection";
import { TransactionType } from "./Dashboard/TransactionType";
import { IoIosTrendingUp, IoIosTrendingDown } from "react-icons/io";
import { SlWallet } from "react-icons/sl";
import { TbCategory } from "react-icons/tb";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { RecentTransactions } from "./Dashboard/RecentTransactions";


export function Dashboard({ handleOpen, burgerIsOpen, setBurgerIsOpen, transactions }) {

  const [selectedCategory, setSelectedCategory] = useState('All categories');
  const [selectedTimePeriod, setSelectedTimePeriod] = useState('All Time');
  const [selectedTransactionType, setSelectedTransactionType] = useState('All Types');

  const [isTimePeriodSelectorOpen, setIsTimePeriodSelectorOpen] = useState(false);
  const [isCategorySelectorOpen, setIsCategorySelectorOpen] = useState(false);
  const [isTransactionSelectorOpen, setIsTransactionSelectorOpen] = useState(false);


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

            <div className="flex flex-col gap-y-5 p-5 
        border-gray-300 border rounded-xl shadow-sm bg-white ">
              <p className="font-semibold">Filters</p>
              <div className="grid sm:grid-cols-2 grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <p className="text-sm font-semibold">Time Period</p>
                  <div className="relative  
              flex justify-between items-center
              border-gray-200  w-full bg-gray-100 px-1 py-1.5 rounded-md" onClick={() => setIsTimePeriodSelectorOpen(prev => !prev)} >
                    <p className="px-2 text-sm">
                      {selectedTimePeriod}
                    </p>
                    {
                      isTimePeriodSelectorOpen &&
                      <button className="px-2"  >
                        <MdKeyboardArrowDown size={20} color="lightgray" />
                        <div className="absolute left-0 top-10 space-y-1.5 px-0.5 py-2 rounded shadow border-gray-300 border bg-white w-full z-50 ">
                          <TimePeriodSelection setSelectedTimePeriod={setSelectedTimePeriod} />
                        </div>
                      </button>
                    }

                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold">Category</p>
                  <div className="relative  
              flex justify-between items-center
              border-gray-200  w-full bg-gray-100 px-1 py-1.5 rounded-md" onClick={() => setIsCategorySelectorOpen(prev => !prev)} >
                    <p className="px-2 text-sm">
                      {selectedCategory}
                    </p>
                    {
                      isCategorySelectorOpen &&
                      <button className="px-2"  >
                        <MdKeyboardArrowDown size={20} color="lightgray" />
                        <div className="absolute left-0 top-10 space-y-1.5 px-0.5 py-2 rounded shadow border-gray-300 border bg-white w-full z-50 ">
                          <CategorySelection setSelectedCategory={setSelectedCategory} />
                        </div>
                      </button>
                    }

                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold">Transaction Type</p>
                  <div className="relative  
              flex justify-between items-center
              border-gray-200  w-full bg-gray-100 px-1 py-1.5 rounded-md" onClick={() => setIsTransactionSelectorOpen(prev => !prev)}>
                    {/* <input type="text" name="" id="" value={selectedCategory} disabled /> */}
                    <p className="px-2 text-sm">
                      {selectedTransactionType}
                    </p>
                    {
                      isTransactionSelectorOpen &&
                      <button className="px-2"  >
                        <MdKeyboardArrowDown size={20} color="lightgray" />
                        <div className="absolute left-0 top-10 space-y-1.5 px-0.5 py-2 rounded shadow border-gray-300 border bg-white w-full z-50">
                          <TransactionType setSelectedTransactionType={setSelectedTransactionType} />
                        </div>
                      </button>
                    }
                  </div>
                </div>
              </div>
            </div>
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

            <RecentTransactions transactions={transactions} />



          </div>

        </section>

      </div >

    </Fragment >

  )
}