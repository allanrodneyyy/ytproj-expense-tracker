import express from 'express';
import { budgetSchema } from '../utils/schema/goalsSchema.js';
import { checkSchema, matchedData, validationResult } from 'express-validator';


const router = express.Router();
let monthlyBudget = 0;

router.get('/', (req, res) => {

  res.status(200).json(monthlyBudget)
})


router.post('/save_budget', checkSchema(budgetSchema), (req, res) => {
  const validatorResult = validationResult(req);
  console.log(validatorResult);
  if (!validatorResult.isEmpty())
    return res.status(404).json({ message: '404 status' })

  const data = matchedData(req);
  monthlyBudget = data.budget;

  res.status(201).json(monthlyBudget);
})

export default router;