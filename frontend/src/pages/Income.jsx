import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";
import "./Income.css";
import DashboardLayout from "../components/DashboardLayout";

function Income() {
  const { incomeList, addIncome, deleteIncome } = useExpense();

  const [income, setIncome] = useState({
    source: "",
    amount: "",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    setIncome({
      ...income,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!income.source || !income.amount || !income.date) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      await addIncome(income);
      alert(`Income of ₹${income.amount} added successfully!`);
    } catch (error) {
      alert(error.message);
      return;
    }

    setIncome({
      source: "",
      amount: "",
      date: "",
      description: "",
    });
  };

  return (
    <DashboardLayout>

      {/* SIDEBAR */}
{/* MAIN CONTENT */}

      <main className="income-main">

        <div className="income-page-header">
          <div>
            <h1>Add Income</h1>

            <p>
              Record your income and keep your finances organized.
            </p>
          </div>
        </div>


        {/* FORM + SAVED INCOME */}

        <div className="income-content">

          {/* INCOME FORM */}

          <div className="income-card">

            <div className="income-icon-large">
              ↗
            </div>

            <h2>Income Details</h2>

            <p className="income-description">
              Enter the details of your income below.
            </p>


            <form
              onSubmit={handleSubmit}
              className="income-form"
            >

              <div className="income-field">

                <label>Income Source *</label>

                <input
                  type="text"
                  name="source"
                  placeholder="e.g. Salary, Freelance"
                  value={income.source}
                  onChange={handleChange}
                />

              </div>


              <div className="income-field">

                <label>Amount *</label>

                <div className="amount-input">

                  <span>₹</span>

                  <input
                    type="number"
                    step="0.01"
                    name="amount"
                    placeholder="Enter amount"
                    value={income.amount}
                    onChange={handleChange}
                  />

                </div>

              </div>


              <div className="income-field">

                <label>Date *</label>

                <input
                  type="date"
                  name="date"
                  value={income.date}
                  onChange={handleChange}
                />

              </div>


              <div className="income-field">

                <label>Description</label>

                <textarea
                  name="description"
                  placeholder="Add a note (optional)"
                  value={income.description}
                  onChange={handleChange}
                ></textarea>

              </div>


              <button
                type="submit"
                className="add-income-button"
              >
                + Add Income
              </button>

            </form>

          </div>


          {/* SAVED INCOME */}

          <div className="saved-income-section">

            <div className="saved-income-header">

              <h3>Saved Income</h3>

              <span>
                {incomeList.length} entries
              </span>

            </div>


            {incomeList.length === 0 ? (

              <p className="no-income">
                No income entries yet.
              </p>

            ) : (

              <div className="saved-income-list">

                {incomeList.map((item) => (

                  <div
                    className="saved-income-item"
                    key={item.id}
                  >

                    <div className="saved-income-details">

                      <strong>
                        {item.source}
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


                    <div className="saved-income-right">

                      <strong>
                        +₹{Number(item.amount).toLocaleString("en-IN")}
                      </strong>

                      <button
                        type="button"
                        onClick={() => {

                          const confirmed = window.confirm(
                            "Are you sure you want to delete this income?"
                          );

                          if (confirmed) {
                            deleteIncome(item.id).catch((error) => alert(error.message));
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

export default Income;