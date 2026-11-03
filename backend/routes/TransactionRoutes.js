import { Router } from 'express'
import { body, checkSchema, matchedData, query, validationResult } from 'express-validator';
import { transactionValidationSchema } from '../utils/schema/validationSchema.js';

const router = Router();

let transactions = [{
  id: 0, title: 'Sample', date: '03/10/2026'
}, {
  id: 1, title: 'Sample-1', date: '04/10/2026'
}, {
  id: 2, title: 'Sample-2', date: '04/10/2026'
}, {
  id: 3, title: 'Sample-3', date: '03/10/2026'
}, {
  id: 4, title: 'Sample-4', date: '03/10/2026'
}]

const resolveTransaction = (req, res, next) => {
  const transactionId = parseInt(req.params.id);
  if (isNaN(transactionId))
    return res.status(400).json({ msg: 'Invalid request' });

  const transactionIndex = transactions.findIndex((transaction) => transaction.id === transactionId)

  if (transactionIndex === -1)
    return res.status(404).json({ msg: 'Transaction not found' });

  req.transactionIndex = transactionIndex;
  next();
}

router.get('/',
  query('title').isString().notEmpty().isLength({ min: 2, max: 5 }).withMessage('Must be 2-5 characters'),
  (req, res) => {
    const validatorResult = validationResult(req);
    console.log(validatorResult)
    const { title, date } = req.query;

    if (!title || !date) return res.json(transactions);

    if (title && date) {
      const results = transactions.filter((transaction) => {
        const dateFilter = transaction.date === date;
        const titleFilter = transaction.title.includes(title);

        return dateFilter && titleFilter
      })

      res.json(results);
    }

  });

router.post('/',
  checkSchema(transactionValidationSchema),
  (req, res) => {
    const validatorResult = validationResult(req);
    if (!validatorResult.isEmpty())
      return res.status(400).json({ errors: validatorResult.array() });

    const data = matchedData(req);
    // if (!body.title && !body.date)

    if (data) {
      const newTransaction = {
        id: transactions.length,
        ...data
      }

      transactions.push(newTransaction)
      return res.status(201).json(transactions);
    }
  });

router.get('/:id', (req, res) => {
  const transactionId = parseInt(req.params.id);
  if (isNaN(transactionId))
    return res.status(400).json({ msg: 'Invalid request' });

  const transaction = transactions.find((trans) => trans.id === transactionId);

  if (!transaction)
    return res.status(404).json({ msg: 'Transaction not found' });

  res.json(transaction);

});

router.put('/:id', (req, res) => {
  const transactionId = parseInt(req.params.id);
  const { body } = req;
  if (isNaN(transactionId))
    return res.status(400).json({ msg: 'Invalid request' });

  const transactionIndex = transactions.findIndex((transaction) => transaction.id === transactionId)

  if (transactionIndex === -1)
    return res.status(404).json({ msg: 'Transaction not found' });

  transactions[transactionIndex] = {
    id: transactionId,
    ...body,
  }

  res.status(200).json(transactions);

});

router.patch('/:id', resolveTransaction, (req, res) => {
  const { body, transactionIndex } = req;
  transactions[transactionIndex] = {
    ...transactions[transactionIndex],
    ...body,
  }
  res.status(200).json(transactions);
});


router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const transactionId = parseInt(id);
  if (isNaN(transactionId))
    return res.status(400).json({ msg: 'Invalid request' });


  transactions = transactions.filter((transaction) => transaction.id !== transactionId);

  res.json(transactions);
});

export default router;
