import { Expense } from '../modals/expense.model.js';
import { aiSuggestCategory } from '../services/expenseAi.js';   // 👈 AI service import

/**
 * Add a new expense (with AI auto-category if not provided)
 */
export const addExpense = async (req, res) => {
    try {
        const { description, amount, category: inputCategory } = req.body;
        const userId = req.id; // must be set by your auth middleware

        if (!description || !amount) {
            return res.status(400).json({
                message: "Description and amount are required",
                success: false
            });
        }

        // agar user category nahi deta to AI se suggest karao
        let category = inputCategory;
        let categoryConfidence = null;
        let categorySource = "user";

        if (!category || category.toLowerCase()==="other") {
            const ai = await aiSuggestCategory(description);
            category = ai.category || "Other";
            categoryConfidence = ai.confidence ?? null;
            categorySource = ai.source || "ai";
        }

        const expense = await Expense.create({
            description,
            amount,
            category,
            categoryConfidence,
            categorySource,
            userId
        });

        return res.status(201).json({
            message: "New Expense Added",
            expense,
            success: true
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error while adding expense",
            error: error.message,
            success: false
        });
    }
};


/**
 * Get all expenses (with optional category & done filter)
 */
export const getAllExpense = async (req, res) => {
    try {
        const userId = req.id;
        let category = req.query.category || "";
        let done = req.query.done || "";

        const query = { userId };

        // Category filter
        if (category.toLowerCase() !== "all" && category.trim() !== "") {
            query.category = { $regex: category, $options: 'i' };
        }

        // Done filter
        if (done.toLowerCase() === "done") {
            query.done = true;
        } else if (done.toLowerCase() === "undone") {
            query.done = false;
        }

        const expenses = await Expense.find(query);

        if (!expenses || expenses.length === 0) {
            return res.status(404).json({
                message: "No Expense Found",
                success: false
            });
        }

        return res.status(200).json({
            expenses,
            success: true
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error while fetching expenses",
            error: error.message,
            success: false
        });
    }
};


/**
 * Mark an expense as done or undone
 */
export const markAsDoneOrUndone = async (req, res) => {
    try {
        const expenseId = req.params.id;
        const { done } = req.body; // expects true or false

        if (typeof done !== "boolean") {
            return res.status(400).json({
                message: "Invalid value for 'done'. Must be true or false.",
                success: false
            });
        }

        const expense = await Expense.findByIdAndUpdate(
            expenseId,
            { done },
            { new: true }
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense Not Found",
                success: false
            });
        }

        return res.status(200).json({
            message: `Expense marked as ${expense.done ? "done" : "undone"}`,
            expense,
            success: true
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error while updating expense status",
            error: error.message,
            success: false
        });
    }
};


/**
 * Remove an expense
 */
export const removeExpense = async (req, res) => {
    try {
        const expenseId = req.params.id;
        const expense = await Expense.findByIdAndDelete(expenseId);

        if (!expense) {
            return res.status(404).json({
                message: "Expense Not Found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Expense Removed",
            success: true
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error while removing expense",
            error: error.message,
            success: false
        });
    }
};


/**
 * Update an expense
 */
export const updateExpense = async (req, res) => {
    try {
        const { description, amount, category } = req.body;
        const expenseId = req.params.id;

        const updateData = {};
        if (description) updateData.description = description;
        if (amount) updateData.amount = amount;
        if (category) updateData.category = category;

        const expense = await Expense.findByIdAndUpdate(
            expenseId,
            updateData,
            { new: true }
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense Not Found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Expense Updated",
            expense,
            success: true
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error while updating expense",
            error: error.message,
            success: false
        });
    }
};
