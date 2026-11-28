import express from 'express';
import { budgetSchema } from '../utils/schema/goalsSchema.js';
import { checkSchema, matchedData, validationResult } from 'express-validator';

const router = express.Router();
let monthlyBudget = 0;

//get budget
router.get('/', (req, res) => {
  res.status(200).json(monthlyBudget)
})


//Save budget
router.post('/save_budget', checkSchema(budgetSchema), (req, res) => {
  console.log(req.body);
  const validatorResult = validationResult(req);
  if (!validatorResult.isEmpty())
    return res.status(422).json({ message: '404 status' })

  const data = matchedData(req);
  monthlyBudget = data.budget;

  res.status(201).json(monthlyBudget);
})

export default router


