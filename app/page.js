"use client";

import { useEffect, useState } from "react";

const API = "https://expense-server-iota.vercel.app/";

const INITIAL_DATA = {
  title: "",
  amount: "",
  category: "food",
};

export default function Home() {
  const [expenseData, setExpenseData] = useState([]);
  const [formData, setFormData] = useState(INITIAL_DATA);
  const [editing, setEditing] = useState(null);

  const getData = async () => {
    try {
      const response = await fetch(`${API}/expenses`);

      if (!response.ok) {
        throw new Error("Failed to fetch expenses");
      }

      const data = await response.json();
      setExpenseData(data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  const handleOnChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const setData = async () => {
    try {
      const response = await fetch(`${API}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to add expense");
      }

      setFormData(INITIAL_DATA);
      await getData();
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  const deleteData = async (id) => {
    try {
      const response = await fetch(`${API}/expenses/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete expense");
      }

      await getData();
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  const putData = async (id) => {
    try {
      const response = await fetch(`${API}/expenses/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to update expense");
      }

      setEditing(null);
      setFormData(INITIAL_DATA);

      await getData();
    } catch (error) {
      console.error("Error updating expense:", error);
    }
  };

  const handleEdit = (expense) => {
    setEditing(expense.id);

    setFormData({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
    });
  };

  const handleCancel = () => {
    setEditing(null);
    setFormData(INITIAL_DATA);
  };

  const handleEditSubmit = (event, id) => {
    event.preventDefault();
    putData(id);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim() || !formData.amount) {
      return;
    }

    setData();
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-100 px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-800 mb-3">
            Expense Tracker
          </h1>

          <p className="text-gray-500">
            Track your expenses and manage your money 💰
          </p>
        </div>

        {editing === null && (
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex flex-col sm:flex-row flex-wrap gap-3 mb-10"
          >
            <input
              name="title"
              placeholder="Write Name"
              value={formData.title}
              onChange={handleOnChange}
              required
              className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            />

            <input
              name="amount"
              type="number"
              min="0"
              step="any"
              placeholder="Amount"
              value={formData.amount}
              onChange={handleOnChange}
              required
              className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleOnChange}
              className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-indigo-400 transition"
            >
              <option value="food">🍔 Food</option>
              <option value="transport">🚗 Transport</option>
              <option value="fun">🎮 Fun</option>
              <option value="school">📚 School</option>
            </select>

            <button
              type="submit"
              className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition duration-200"
            >
              + Add Expense
            </button>
          </form>
        )}

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold text-gray-800">Your Expenses</h2>

          <span className="text-sm text-gray-500">
            {expenseData.length} items
          </span>
        </div>

        <div className="space-y-4">
          {expenseData.map((expense) => (
            <div
              key={expense.id}
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:shadow-lg transition duration-300"
            >
              {editing === expense.id ? (
                <form
                  onSubmit={(event) => handleEditSubmit(event, expense.id)}
                  className="flex flex-col sm:flex-row gap-3 w-full"
                >
                  <input
                    name="title"
                    placeholder="Write Name"
                    value={formData.title}
                    onChange={handleOnChange}
                    required
                    className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                  />

                  <input
                    name="amount"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Amount"
                    value={formData.amount}
                    onChange={handleOnChange}
                    required
                    className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                  />

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleOnChange}
                    className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                  >
                    <option value="food">🍔 Food</option>
                    <option value="transport">🚗 Transport</option>
                    <option value="fun">🎮 Fun</option>
                    <option value="school">📚 School</option>
                  </select>

                  <button
                    type="submit"
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-3 rounded-xl transition"
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold px-5 py-3 rounded-xl transition"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-2xl">
                      {expense.category === "food" && "🍔"}
                      {expense.category === "transport" && "🚗"}
                      {expense.category === "fun" && "🎮"}
                      {expense.category === "school" && "📚"}
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-gray-800">
                        {expense.title}
                      </h2>

                      <p className="text-sm text-gray-400 capitalize">
                        {expense.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <p className="text-xl font-bold text-indigo-600">
                      {Number(expense.amount).toLocaleString()}₮
                    </p>

                    <button
                      type="button"
                      onClick={() => deleteData(expense.id)}
                      className="text-xl hover:scale-125 transition"
                    >
                      🗑️
                    </button>

                    <button
                      type="button"
                      onClick={() => handleEdit(expense)}
                      className="text-xl hover:scale-125 transition"
                    >
                      ✏️
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}

          {expenseData.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
              <p className="text-4xl mb-3">💸</p>

              <p className="text-gray-500 font-medium">No expenses yet!</p>

              <p className="text-gray-400 text-sm mt-1">
                Add your first expense above.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
