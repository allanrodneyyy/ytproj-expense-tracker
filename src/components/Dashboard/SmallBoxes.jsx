import { IoIosTrendingUp, IoIosTrendingDown } from "react-icons/io";
import { SlWallet } from "react-icons/sl";
import { TbCategory } from "react-icons/tb";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { useEffect, useRef, useState } from "react";
import { categories } from "../../data/categories";
import axios from "axios";
import convert_amount from "../../utils/convert_amount";

function SmallBoxes({ transactions, topCategory, setTopCategory }) {

  const [totals, setTotals] = useState({
    totalIncome: 0,
    totalExpense: 0,
    totalBalance: 0
  });

  let tempTransaction = []

  useEffect(() => {
    loadTempTransactions();
  }, [transactions]);

  const loadTempTransactions = async () => {
    try {
      const response = await axios.get('/api/transactions');
      if (response.statusText === 'OK') {
        tempTransaction = response.data;
        calculateTotals(tempTransaction);
        findTopCategory(tempTransaction);
      }
    } catch (err) {
      throw new Error('Invalid small_boxes request');
    }
  }


  function calculateTotals(tempTransaction) {
    let incomeHolder = 0;
    let expenseHolder = 0;
    tempTransaction.forEach((transaction) => {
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
  }

  function findTopCategory(tempTransaction) {
    const results = tempTransaction.reduce((acc, curr) => {
      const category = curr.category;
      const existing = acc.find((data) => Number(data.id) === Number(category));
      if (existing)
        existing.amount++
      else {
        acc.push({
          id: category,
          amount: 1
        })
      }
      return acc;
    }, [])

    //Logic for finding the top category within the object
    const max = results.reduce((prev, accCurr) => {
      return (prev && prev.amount > accCurr.amount) ? prev : accCurr
    }, [])
    const TOP_CATEGORY = categories.find((data) => Number(data.id) === Number(max.id));

    setTopCategory(TOP_CATEGORY ? TOP_CATEGORY.name : 'N/A');
  }

  return (
    <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 grid-cols-2 gap-5 text - xs md: text - sm">
      <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl " >
        <div className="flex justify-between mb-5 items-center">
          <p className="font-semibold text-sm">Total Income</p>
          <IoIosTrendingUp color="green" />
        </div>
        <p className="text-green-600 font-bold">${convert_amount(totals.totalIncome)}</p>
      </div >
      <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
        <div className="flex justify-between mb-5 items-center">
          <p className="font-semibold text-sm">Total Expense</p>
          <IoIosTrendingDown color="red" />
        </div>
        <p className="text-red-600 font-bold">${convert_amount(totals.totalExpense)}</p>
      </div>

      <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
        <div className="flex justify-between mb-5 items-center">
          <p className="font-semibold text-sm">Balance</p>
          <SlWallet color="blue" />
        </div>
        <p className="text-blue-600 font-bold">${convert_amount(totals.totalBalance)}</p>
      </div>

      <div className="border border-gray-300 py-6 px-5 bg-white rounded-2xl ">
        <div className="flex justify-between mb-5 items-center">
          <p className="font-semibold ">Top Category</p>
          <TbCategory color="purple" />
        </div>
        <p className="text-purple-600 font-bold">{topCategory}</p>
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