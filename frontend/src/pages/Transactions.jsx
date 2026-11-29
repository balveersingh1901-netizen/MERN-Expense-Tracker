
import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";
import "./Transactions.css";
import DashboardLayout from "../components/DashboardLayout";

function Transactions() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("all");

  const [editingTransaction, setEditingTransaction] = useState(null);
  const [editingTransactionData, setEditingTransactionData] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    amount: "",
    date: "",
    description: "",
  });

  const {
    incomeList,
    expenseList,
    deleteIncome,
    deleteExpense,
    updateIncome,
    updateExpense,
  } = useExpense();

  // Combine income and expenses
  const transactions = [
    ...incomeList.map((item) => ({
      ...item,
      type: "income",
      title: item.source,
    })),

    ...expenseList.map((item) => ({
      ...item,
      type: "expense",
      title: item.category,
    })),
  ].sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));

  // Filter transactions
  const getFilteredTransactions = () => {
    let result = transactions;

    if (filter !== "all") {
      result = result.filter((item) => item.type === filter);
    }

    const searchText = search.toLowerCase().trim();

    if (searchText) {
      result = result.filter((item) =>
        item.title.toLowerCase().includes(searchText) ||
        (item.description || "").toLowerCase().includes(searchText)
      );
    }

    if (dateFilter !== "all") {
      const today = new Date();

      result = result.filter((item) => {
        const transactionDate = new Date(item.date);

        if (dateFilter === "thisMonth") {
          return (
            transactionDate.getMonth() === today.getMonth() &&
            transactionDate.getFullYear() === today.getFullYear()
          );
        }

        if (dateFilter === "lastMonth") {
          const lastMonth = new Date(
            today.getFullYear(),
            today.getMonth() - 1,
            1
          );

          return (
            transactionDate.getMonth() === lastMonth.getMonth() &&
            transactionDate.getFullYear() === lastMonth.getFullYear()
          );
        }

        return true;
      });
    }

    return result;
  };

  const filteredTransactions = getFilteredTransactions();

  // Open edit form
  const handleEdit = (item) => {
    setEditingTransaction(item.id);
    setEditingTransactionData(item);

    setEditForm({
      title: item.title,
      amount: item.amount,
      date: item.date,
      description: item.description || "",
    });
  };

  // Handle form changes
  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingTransaction(null);
    setEditingTransactionData(null);
  };

  // Save updated transaction
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (
      !editForm.title.trim() ||
      !editForm.amount ||
      Number(editForm.amount) <= 0 ||
      !editForm.date
    ) {
      alert("Please enter valid transaction details.");
      return;
    }

    if (!editingTransactionData) return;

    if (editingTransactionData.type === "income") {
      try {
        await updateIncome({
          id: editingTransactionData.id,
          source: editForm.title.trim(),
          amount: editForm.amount,
          date: editForm.date,
          description: editForm.description,
        });
      } catch (error) { alert(error.message); return; }
    } else {
      try {
        await updateExpense({
          id: editingTransactionData.id,
          category: editForm.title,
          amount: editForm.amount,
          date: editForm.date,
          description: editForm.description,
        });
      } catch (error) { alert(error.message); return; }
    }

    handleCancelEdit();
    alert("Transaction updated successfully!");
  };

  return (
    <DashboardLayout>
<main className="transactions-main">

        <div className="transactions-header">
          <h1>Transactions</h1>
          <p>View and manage all your income and expenses.</p>
        </div>

        <div className="transactions-card">

          {/* EDIT TRANSACTION FORM */}

          {editingTransaction !== null && (
            <div className="edit-transaction-card">

              <h2>Edit Transaction</h2>

              <form onSubmit={handleUpdate}>

                <label>
                  {editingTransactionData?.type === "income"
                    ? "Income Source"
                    : "Expense Category"}
                </label>

                {editingTransactionData?.type === "income" ? (
                  <input
                    type="text"
                    name="title"
                    value={editForm.title}
                    onChange={handleEditChange}
                    required
                  />
                ) : (
                  <select
                    name="title"
                    value={editForm.title}
                    onChange={handleEditChange}
                    required
                  >
                    <option value="Food">Food</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Bills">Bills</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="Other">Other</option>
                  </select>
                )}

                <label>Amount</label>
                <input
                  type="number"
                  step="0.01"
                  name="amount"
                  min="0.01"
                  value={editForm.amount}
                  onChange={handleEditChange}
                  required
                />

                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={editForm.date}
                  onChange={handleEditChange}
                  required
                />

                <label>Description</label>
                <textarea
                  name="description"
                  value={editForm.description}
                  onChange={handleEditChange}
                />

                <div className="edit-form-buttons">

                  <button type="submit">
                    Save Changes
                  </button>

                  <button
                    type="button"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </button>

                </div>

              </form>
            </div>
          )}

          <h2>All Transactions</h2>

          {/* FILTER TOOLBAR */}

          <div className="transaction-toolbar">

            <div className="transaction-date-filter">
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              >
                <option value="all">All Dates</option>
                <option value="thisMonth">This Month</option>
                <option value="lastMonth">Last Month</option>
              </select>
            </div>

            <div className="transaction-filters">

              <button
                className={filter === "all" ? "active" : ""}
                onClick={() => setFilter("all")}
              >
                All
              </button>

              <button
                className={filter === "income" ? "active" : ""}
                onClick={() => setFilter("income")}
              >
                Income
              </button>

              <button
                className={filter === "expense" ? "active" : ""}
                onClick={() => setFilter("expense")}
              >
                Expenses
              </button>

            </div>

            <div className="transaction-search">

              <input
                type="text"
                placeholder="Search transactions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => setSearch("")}
                >
                  Clear
                </button>
              )}

            </div>

            <button
              type="button"
              className="clear-filters"
              onClick={() => {
                setFilter("all");
                setDateFilter("all");
                setSearch("");
              }}
            >
              Reset
            </button>

          </div>

          {/* TRANSACTION COUNT */}

          <p className="transaction-count">
            {filteredTransactions.length} transaction
            {filteredTransactions.length !== 1 ? "s" : ""} found
          </p>

          {/* TRANSACTION LIST */}

          {transactions.length === 0 ? (

            <p className="transactions-empty">
              No transactions yet.
            </p>

          ) : filteredTransactions.length === 0 ? (

            <p className="transactions-empty">
              No transactions match your filters.
            </p>

          ) : (

            <div className="all-transactions-list">

              {filteredTransactions.map((item) => (

                <div
                  className="all-transaction-item"
                  key={`${item.type}-${item.id}`}
                >

                  <div className="all-transaction-icon">
                    {item.type === "income" ? "💰" : "💸"}
                  </div>

                  <div className="all-transaction-details">

                    <strong>{item.title}</strong>

                    <span>
                      {item.type === "income" ? "Income" : "Expense"}
                      {" • "}
                      {new Date(item.date).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}

                      {item.description && ` • ${item.description}`}
                    </span>

                  </div>

                  <strong
                    className={`all-transaction-amount ${
                      item.type === "income" ? "income" : "expense"
                    }`}
                  >
                    {item.type === "income" ? "+" : "-"}₹
                    {Number(item.amount).toLocaleString("en-IN")}
                  </strong>

                  <button
                    type="button"
                    className="all-transaction-edit"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="all-transaction-delete"
                    onClick={() => {
                      const confirmed = window.confirm(
                        "Are you sure you want to delete this transaction?"
                      );

                      if (!confirmed) return;

                      if (item.type === "income") {
                        deleteIncome(item.id).catch((error) => alert(error.message));
                      } else {
                        deleteExpense(item.id).catch((error) => alert(error.message));
                      }
                    }}
                  >
                    Delete
                  </button>

                </div>

              ))}

            </div>

          )}

        </div>

      </main>
    </DashboardLayout>
  );
}

export default Transactions;
