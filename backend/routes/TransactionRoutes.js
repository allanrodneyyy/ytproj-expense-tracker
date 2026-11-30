import { Router } from 'express'
import { checkSchema, matchedData, validationResult } from 'express-validator';
import { transactionValidationSchema } from '../utils/schema/validationSchema.js';
import dayjs from 'dayjs';

const router = Router();

export let transactions = [];

router.get('/', (req, res) => {
  res.status(200).json(transactions);
});

router.get('/expenses', (req, res) => {
  let amount = 0;
  transactions
    .filter(transaction => Number(transaction.type) === 2)
    .map(transaction => {
      amount += Number(transaction.amount)
    })
  res.status(200).json({ expenses: amount })
})

router.get('/savings', (req, res) => {
  let amount = 0;
  transactions
    .filter(transaction => Number(transaction.type) === 1)
    .map(transaction => {
      amount += Number(transaction.amount)
    })
  res.status(200).json({ savings: amount })
})

//Default router for transactions and with transaction filter.
router.get('/recent_transaction', (req, res) => {
  const { date, type, category } = req.query;

  const FILTER_START_DATE = dayjs().month(date).startOf('month').format('YYYY-MM-DD');
  const FILTER_END_DATE = dayjs().month(date).endOf('month').format('YYYY-MM-DD');

  if (transactions.length === 0)
    res.status(200).json(transactions);

  const filteredTransaction = transactions
    .filter(transaction => {

      if (Number(category) === 0)
        return (
          (FILTER_START_DATE <= transaction.date && FILTER_END_DATE >= transaction.date)
          && Number(transaction.type) === Number(type)
        )

      const TYPE_FILTER = ((FILTER_START_DATE <= transaction.date && FILTER_END_DATE >= transaction.date)
        && Number(transaction.type) === Number(type));
      const CATEGORY_FILTER = ((FILTER_START_DATE <= transaction.date && FILTER_END_DATE >= transaction.date)
        && Number(transaction.category) === Number(category));

      return TYPE_FILTER && CATEGORY_FILTER
    })


  res.status(200).json(filteredTransaction);
});


router.post('/', checkSchema(transactionValidationSchema), (req, res) => {
  console.log(req.body);
  const validatorResult = validationResult(req);
  if (!validatorResult.isEmpty())
    return res.status(404).json({ message: validatorResult.array() })

  const data = matchedData(req);
  const newTransaction = {
    id: transactions.length + 1,
    ...data
  }

  transactions.push(newTransaction);
  return res.status(201).json(newTransaction);

})



export default router;
