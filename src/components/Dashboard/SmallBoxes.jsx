import { IoIosTrendingUp, IoIosTrendingDown } from "react-icons/io";
import { SlWallet } from "react-icons/sl";
import { TbCategory } from "react-icons/tb";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { useEffect, useRef, useState } from "react";
import { categories } from "../../data/categories";

function SmallBoxes({ transactions, topCategory, setTopCategory }) {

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
    findTopCategory();

  }, [transactions]);

  // function findTopCategory() {
  // //Looping every transaction
  // //Checking if the category is in the top holder
  // //If not, push.
  // //If yes, add amount
  // transactions.forEach((data) => {
  //   let result = topCategory.find((cat_id) => Number(cat_id.id) === Number(data.category));
  //   if (!result) {
  //     setTopCategory([{ id: data.category, amount: 1 }])
  //     // setTopCategory([{
  //     //   ...topCategory,
  //     //   id: data.category,
  //     //   amount: 1
  //     // }])
  //   }
  //   else
  //     setTopCategory(prev => [...prev, { id: data.category, amount: 1 }])
  // })

  //Adjust the slice for top 
  // const topThreeCategory = topCategory
  //   .sort((a, b) => b.amount - a.amount)
  //   .slice(0, 1);
  // }

  // const sampleData = [{
  //   date: '2026-10-04',
  //   type: '1',
  //   category: '7',
  //   amount: '5',
  //   description: 'Sample Description'
  // }, {
  //   date: '2026-10-04',
  //   type: '1',
  //   category: '8',
  //   amount: '5',
  //   description: 'Sample Description'
  // }, {
  //   date: '2026-10-04',
  //   type: '1',
  //   category: '8',
  //   amount: '5',
  //   description: 'Sample Description'
  // }]




  function findTopCategory() {
    const results = transactions.reduce((acc, curr) => {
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

    setTopCategory(TOP_CATEGORY.name);
  }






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