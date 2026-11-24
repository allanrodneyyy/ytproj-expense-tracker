import express from 'express';
import { budgetSchema, savingsSchema } from '../utils/schema/goalsSchema.js';
import { checkSchema, matchedData, validationResult } from 'express-validator';


const router = express.Router();
let monthlyBudget = 0;
let savingsGoal = 0;

//get budget
router.get('/', (req, res) => {
  res.status(200).json(monthlyBudget)
})


//Save budget
router.post('/save_budget', checkSchema(budgetSchema), (req, res) => {
  const validatorResult = validationResult(req);
  if (!validatorResult.isEmpty())
    return res.status(422).json({ message: '404 status' })

  const data = matchedData(req);
  monthlyBudget = data.budget;

  res.status(201).json(monthlyBudget);
})


//get savings
router.get('/get_savings', (req, res) => {
  res.status(200).json(savingsGoal)
})


// save savings
router.post('/save_savings', checkSchema(savingsSchema), (req, res) => {
  const validatorResult = validationResult(req);
  if (!validatorResult.isEmpty())
    return res.status(422).json({ message: '404 status' })

  const data = matchedData(req);
  savingsGoal = data.savings;
  console.log(savingsGoal);

  res.status(201).json(savingsGoal);
})

export default router;