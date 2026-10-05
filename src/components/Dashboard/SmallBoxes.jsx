import { IoIosTrendingUp, IoIosTrendingDown } from "react-icons/io";
import { SlWallet } from "react-icons/sl";
import { TbCategory } from "react-icons/tb";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { useEffect, useRef, useState } from "react";

function SmallBoxes({ transactions }) {
  // const sampleData = [{
  //   date: '2026-10-04',
  //   type: '1',
  //   category: '7',
  //   amount: '5',
  //   description: 'Sample Description'
  // }]

  const [totals, setTotals] = useState({
    totalIncome: 0,
    totalExpense: 0,
    totalBalance: 0
  });

  useEffect(() => {
    let incomeHolder = 0;
    let expenseHolder = 0;
    transactions.forEach((transaction) => {
      if (Number(transaction.type) === 1)
        incomeHolder += Number(transaction.amount)
      else
        expenseHolder += Number(transaction.amount);
    });

    setTotals({
      ...totals,
      totalIncome: incomeHolder,
      totalExpense: expenseHolder,
      totalBalance: incomeHolder - expenseHolder
    })


  }, [transactions])

  return (
    <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 grid-cols-2 gap-5 text - xs md: text - sm">
      <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl " >
        <div className="flex justify-between mb-5 items-center">
          <p className="font-semibold text-sm">Total Income</p>
          <IoIosTrendingUp color="green" />
        </div>
        <p className="text-green-600 font-bold">${totals.totalIncome}</p>
      </div >
      <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
        <div className="flex justify-between mb-5 items-center">
          <p className="font-semibold text-sm">Total Expense</p>
          <IoIosTrendingDown color="red" />
        </div>
        <p className="text-red-600 font-bold">${totals.totalExpense}</p>
      </div>

      <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
        <div className="flex justify-between mb-5 items-center">
          <p className="font-semibold text-sm">Balance</p>
          <SlWallet color="blue" />
        </div>
        <p className="text-blue-600 font-bold">${totals.totalBalance}</p>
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
    </div >
  )

}


export default SmallBoxes;