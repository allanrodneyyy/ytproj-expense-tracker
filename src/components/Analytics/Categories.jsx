import axios from 'axios'
import { useState, useEffect } from 'react';
import ExpenseDistribution from './Categories/ExpenseDistribution';
import CategorySpending from './Categories/CategorySpending';
export function Categories({ transactions }) {

  const [expenseDistribution, setExpenseDistribution] = useState([]);
  const [categorySpending, setCategorySpending] = useState([]);

  const fetchCategories = async () => {
    const [{ data }, { data: { category } }] = await Promise.all([
      axios.get('/api/analytics/expense_distribution'),
      axios.get('/api/analytics/category_spending')
    ])

    setExpenseDistribution(data);
    setCategorySpending(category)
  }

  useEffect(() => {
    fetchCategories();
  }, [transactions])


  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5 bg-white">
        <div>
          <p className="font-semibold">Expense Distribution</p>
          <p className=" text-gray-500">Breakdown by category</p>
        </div>
        {expenseDistribution.length > 0 ?
          <ExpenseDistribution expenseDistribution={expenseDistribution} />
          :
          <p>No expense recorded</p>
        }
      </section>

      <section className="border border-gray-300 rounded-2xl shadow p-5 flex flex-col gap-5 bg-white">
        <div>
          <p className="font-semibold">Category Spending</p>
          <p className="text-sm text-gray-500">Amount spent per category</p>
        </div>
        {categorySpending.length > 0 ?
          <CategorySpending categorySpending={categorySpending} />
          :
          <p>No expense recorded</p>
        }
      </section>

    </div>
  )
}