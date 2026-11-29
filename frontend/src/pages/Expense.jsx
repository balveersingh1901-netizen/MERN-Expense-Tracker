import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";
import "./Expense.css";
import DashboardLayout from "../components/DashboardLayout";

function Expense() {
  const { expenseList, addExpense, deleteExpense } = useExpense();

  const [expense, setExpense] = useState({
    category: "",
    amount: "",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!expense.category || !expense.amount || !expense.date) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      await addExpense(expense);
      alert(`Expense of ₹${expense.amount} added successfully!`);
    } catch (error) {
      alert(error.message);
      return;
    }

    setExpense({
      category: "",
      amount: "",
      date: "",
      description: "",
    });
  };

  return (
    <DashboardLayout>

      {/* SIDEBAR */}
{/* MAIN CONTENT */}

      <main className="expense-main">

        <div className="expense-page-header">

          <div>
            <h1>Add Expense</h1>

            <p>
              Record your spending and keep track of your expenses.
            </p>
          </div>

        </div>


        {/* FORM + SAVED EXPENSES */}

        <div className="expense-content">

          {/* EXPENSE FORM */}

          <div className="expense-card">

            <div className="expense-icon-large">
              ↘
            </div>

            <h2>Expense Details</h2>

            <p className="expense-description">
              Enter the details of your expense below.
            </p>


            <form
              onSubmit={handleSubmit}
              className="expense-form"
            >

              <div className="expense-field">

                <label>Expense Category *</label>

                <select
                  name="category"
                  value={expense.category}
                  onChange={handleChange}
                >

                  <option value="">
                    Select a category
                  </option>

                  <option value="Food">
                    Food
                  </option>

                  <option value="Shopping">
                    Shopping
                  </option>

                  <option value="Transportation">
                    Transportation
                  </option>

                  <option value="Bills">
                    Bills
                  </option>

                  <option value="Entertainment">
                    Entertainment
                  </option>

                  <option value="Healthcare">
                    Healthcare
                  </option>

                  <option value="Education">
                    Education
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>


              <div className="expense-field">

                <label>Amount *</label>

                <div className="amount-input">

                  <span>₹</span>

                  <input
                    type="number"
                    step="0.01"
                    name="amount"
                    placeholder="Enter amount"
                    value={expense.amount}
                    onChange={handleChange}
                  />

                </div>

              </div>


              <div className="expense-field">

                <label>Date *</label>

                <input
                  type="date"
                  name="date"
                  value={expense.date}
                  onChange={handleChange}
                />

              </div>


              <div className="expense-field">

                <label>Description</label>

                <textarea
                  name="description"
                  placeholder="Add a note (optional)"
                  value={expense.description}
                  onChange={handleChange}
                ></textarea>

              </div>


              <button
                type="submit"
                className="add-expense-button"
              >
                − Add Expense
              </button>

            </form>

          </div>


          {/* SAVED EXPENSES */}

          <div className="saved-expense-section">

            <div className="saved-expense-header">

              <h3>Saved Expenses</h3>

              <span>
                {expenseList.length} entries
              </span>

            </div>


            {expenseList.length === 0 ? (

              <p className="no-expense">
                No expense entries yet.
              </p>

            ) : (

              <div className="saved-expense-list">

                {expenseList.map((item) => (

                  <div
                    className="saved-expense-item"
                    key={item.id}
                  >

                    <div className="saved-expense-details">

                      <strong>
                        {item.category}
                      </strong>

                      <span>
                        {new Date(item.date).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </span>

                    </div>


                    <div className="saved-expense-right">

                      <strong>
                        -₹{Number(item.amount).toLocaleString("en-IN")}
                      </strong>


                      <button
                        type="button"
                        onClick={() => {

                          const confirmed = window.confirm(
                            "Are you sure you want to delete this expense?"
                          );

                          if (confirmed) {
                            deleteExpense(item.id).catch((error) => alert(error.message));
                          }

                        }}
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </main>
    </DashboardLayout>
  );
}

export default Expense;