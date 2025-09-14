import { useState, useEffect } from 'react'
import api from "../api/axios"

export default function Dashboard() {
  const [expenses, setExpenses] = useState([])
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [editId, setEditId] = useState(null)
  const [total, setTotal] = useState(0)

  // Load expenses from backend on mount
  useEffect(() => {
    fetchExpenses()
  }, [])

  // Calculate total whenever expenses change
  useEffect(() => {
    const sum = expenses.reduce((acc, exp) => acc + exp.amount, 0)
    setTotal(sum)
  }, [expenses])

  
  const fetchExpenses = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await api.get('/v1/expense/getAll', {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Backend Response", res.data);
    setExpenses(res.data.expenses || []);
  } catch (err) {
    console.log(err);
  }
}


  const addOrUpdateExpense = async (e) => {
    e.preventDefault()
    if (!description || !amount) return

    const newExpense = { description, amount: parseFloat(amount), category }

    try {
      if (editId) {
        // Update existing expense
        await api.put(`/v1/expense/update/${editId}`, newExpense, { withCredentials: true })
        setEditId(null)
      } else {
        // Add new expense
        await api.post('/v1/expense/add', newExpense, { withCredentials: true })
      }
      setDescription('')
      setAmount('')
      setCategory('Food')
      fetchExpenses() // Refresh list from backend
    } catch (err) {
      console.error(err)
    }
  }

  const handleEdit = (expense) => {
    setDescription(expense.description)
    setAmount(expense.amount)
    setCategory(expense.category)
    setEditId(expense._id)
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`/v1/expense/remove/${id}`, { withCredentials: true })
      fetchExpenses()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <section style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '20px' }}>Dashboard</h1>

      {/* Total Expense */}
      <div style={{ marginBottom: '20px', fontWeight: 'bold', fontSize: '18px' }}>
        Total Expense: ₹{total.toFixed(2)}
      </div>

      {/* Expense Form */}
      <form
        onSubmit={addOrUpdateExpense}
        style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}
      >
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
        <button type="submit">{editId ? 'Update' : 'Add Expense'}</button>
      </form>

      {/* Expense List */}
      <ul style={{ padding: 0 }}>
        {expenses.length === 0 && <p>No expenses added yet.</p>}
        {expenses.map((exp) => (
          <li
            key={exp._id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 16px',
              marginBottom: '10px',
              background: '#131a24',
              borderRadius: '10px',
              border: '1px solid #223047',
            }}
          >
            <div>
              <strong>{exp.description}</strong> - ₹{exp.amount}{' '}
              <span style={{ opacity: 0.7, marginLeft: '6px' }}>({exp.category})</span>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => handleEdit(exp)}
                style={{
                  padding: '6px 12px',
                  background: '#3a7afe',
                  color: '#fff',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(exp._id)}
                style={{
                  padding: '6px 12px',
                  background: '#e63946',
                  color: '#fff',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}