import { Router } from 'express'
import { body, checkSchema, matchedData, query, validationResult } from 'express-validator';
import { transactionValidationSchema } from '../utils/schema/validationSchema.js';

const router = Router();

let transactions = []

//Default router for transactions and with transaction filter.
router.get('/', (req, res) => {
  res.json(transactions);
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
