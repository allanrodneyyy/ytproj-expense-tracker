import { Router } from 'express'
import { body, checkSchema, matchedData, query, validationResult } from 'express-validator';
import { transactionValidationSchema } from '../utils/schema/validationSchema.js';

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
  const { start, end, type, category } = req.query;

  const FILTER_TRANSACTION = transactions && (
    transactions.filter((tran) => {
      //This is when the category is all categories but with type and date.
      if (Number(category) === 0)
        return (start < tran.date && end > tran.date) && (Number(tran.type) === Number(type));

      //For filtering type
      const TYPE_FILTER = (start < tran.date && end > tran.date) && (Number(tran.type) === Number(type));
      //For filtering category
      const CATEGORY_FILTER = (start < tran.date && end > tran.date) && (Number(tran.category) === Number(category));

      return TYPE_FILTER && CATEGORY_FILTER
    })
  );
  res.json(FILTER_TRANSACTION);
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
