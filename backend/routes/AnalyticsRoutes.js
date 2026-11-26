import express from 'express';
import { transactions } from './TransactionRoutes.js';
import { categories } from '../data/categories.js';
import dayjs from 'dayjs';

const router = express.Router();

//Route for overview
router.get('/daily', (req, res) => {
  res.status(200).json(transactions);
})

router.get('/monthly', (req, res) => {
  const FILTER_START_DATE = dayjs().startOf('month').format('YYYY-MM-DD');
  const FILTER_END_DATE = dayjs().endOf('month').format('YYYY-MM-DD');

  const monthlyIncomeAndExpense = transactions.reduce((acc, curr) => {
    if (!acc.income)
      acc.income = 0;

    if (!acc.expense)
      acc.expense = 0

    if ((FILTER_START_DATE < curr.date && FILTER_END_DATE > curr.date))
      if (Number(curr.type) === 1)
        acc.income += Number(curr.amount);
      else
        acc.expense += Number(curr.amount)

    return acc;
  }, {})

  if (!monthlyIncomeAndExpense.income && !monthlyIncomeAndExpense.expense) {
    monthlyIncomeAndExpense.income = 0
    monthlyIncomeAndExpense.expense = 0
  }

  res.status(200).json(monthlyIncomeAndExpense);
})

//End of Overview Route

//Start of Categories Route
//Expense Distribution
router.get('/expense_distribution', (req, res) => {
  const expense_distribution = [];
  transactions
    .filter(transaction => Number(transaction.type) === 2)
    .map((transaction) => {
      const result = categories.find((cat) => Number(transaction.category) === Number(cat.id))

      if (result) {
        const ifExist =
          expense_distribution.find((data) => Number(data.id) === Number(result.id));

        if (ifExist)
          ifExist.amount += Number(transaction.amount)
        else
          expense_distribution.push(
            {
              id: result.id,
              name: result.name,
              amount: Number(transaction.amount)
            })

      }
    })
  res.status(200).json(expense_distribution);
});

//Category spending
router.get('/category_spending', (req, res) => {
  const category_spending = [];
  transactions
    .filter(transaction => Number(transaction.type) === 2)
    .map(transaction => {
      const isExisting = category_spending.find(data => Number(transaction.category) === Number(data.id))
      const category = categories.find(category => Number(category.id) === Number(transaction.category));

      if (isExisting)
        isExisting.amount += Number(transaction.amount);
      else
        category_spending.push({
          id: category.id,
          name: category.name,
          amount: Number(transaction.amount)
        })
    })

  res.status(200).json(category_spending);
})


export default router;