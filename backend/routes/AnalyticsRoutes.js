import express from 'express';
import { transactions } from './TransactionRoutes.js';
import dayjs from 'dayjs';

const router = express.Router();

router.get('/', (req, res) => {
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

  res.status(200).json(income, expense);
})

export default router;