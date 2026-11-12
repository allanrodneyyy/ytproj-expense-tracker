import express from 'express';
import { transactions } from './TransactionRoutes.js';
import { categories } from '../data/categories.js';
import dayjs from 'dayjs';

const router = express.Router();


//Route for overview
router.get('/daily', (req, res) => {
  const FILTER_START_DATE = dayjs().startOf('month').format('YYYY-MM-DD');
  const FILTER_END_DATE = dayjs().endOf('month').format('YYYY-MM-DD');

  const income = transactions.reduce((acc, curr) => {
    if (!acc.income)
      acc.income = 0;

    if ((FILTER_START_DATE < curr.date && FILTER_END_DATE > curr.date) && Number(curr.type) === 1)
      acc.income += Number(curr.amount)

    return acc;
  }, {})

  const expense = transactions.reduce((acc, curr) => {
    if (!acc.expense)
      acc.expense = 0;

    if ((FILTER_START_DATE < curr.date && FILTER_END_DATE > curr.date) && Number(curr.type) === 2)
      acc.expense += Number(curr.amount)

    return acc;
  }, {})

  res.json(transactions);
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
router.get('/categories', (req, res) => {
  const expensesCategories = [];
  transactions
    .filter(transaction => Number(transaction.type) === 2)
    .map((transaction) => {
      const result = categories.find((cat) => Number(transaction.category) === Number(cat.id))

      if (result) {
        const ifExist =
          expensesCategories.find((data, index) => Number(data.id) === Number(result.id));

        if (ifExist)
          ifExist.amount += Number(transaction.amount)
        else
          expensesCategories.push(
            {
              id: result.id,
              name: result.name,
              amount: Number(transaction.amount)
            })

      }
    })
  res.status(200).json(expensesCategories);

});

export default router;