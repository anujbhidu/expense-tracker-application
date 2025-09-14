import express from 'express';
import {login,logout,register} from '../controllers/user.controller.js';
import isAuthenticated from '../Middleware/isAuthenticate.js';
import { addExpense, getAllExpense, markAsDoneOrUndone, removeExpense, updateExpense } from '../controllers/expense.controller.js';

const router = express.Router();

router.route("/add").post(addExpense);
router.route("/getAll").get(getAllExpense);
router.route("/remove/:id").delete(removeExpense);
router.route("/update/:id").put(updateExpense);
router.route("/:id/done").put(markAsDoneOrUndone);



export default router;