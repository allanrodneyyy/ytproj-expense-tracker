import { Router } from 'express'
import { body, checkSchema, matchedData, query, validationResult } from 'express-validator';
import { transactionValidationSchema } from '../utils/schema/validationSchema.js';
import dayjs from 'dayjs';

const router = Router();

let transactions = []

//Default router for transactions and with transaction filter.
router.get('/', (req, res) => {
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

  console.log(FILTER_TRANSACTION);

  res.json(FILTER_TRANSACTION);
});

router.post('/', checkSchema(transactionValidationSchema), (req, res) => {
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
