
import { useState, useEffect } from "react";
import { useExpense } from "../context/ExpenseContext";
import "./Budget.css";
import DashboardLayout from "../components/DashboardLayout";

const categories = [
  "Food",
  "Shopping",
  "Transportation",
  "Bills",
  "Entertainment",
  "Healthcare",
  "Education",
  "Other",
];

function Budget() {
  const { expenseList, monthlyBudgets, saveMonthlyBudget } = useExpense();

  const [selectedMonth, setSelectedMonth] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}`;
  });

  const currentBudget = monthlyBudgets[selectedMonth] || {
  total: 0,
  categories: {},
};

const [categoryBudgets, setCategoryBudgets] = useState({});

useEffect(() => {
  setCategoryBudgets(currentBudget.categories || {});
}, [selectedMonth, monthlyBudgets]);

  // Automatically calculate overall budget
  const totalBudget = categories.reduce(
    (total, category) =>
      total + Number(categoryBudgets[category] || 0),
    0
  );

  const monthExpenses = expenseList.filter((item) => {
    const date = new Date(item.date);
    const key = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`;

    return key === selectedMonth;
  });

  const totalSpent = monthExpenses.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  const getCategorySpent = (category) =>
    monthExpenses
      .filter((item) => item.category === category)
      .reduce((total, item) => total + Number(item.amount), 0);

  const handleMonthChange = (value) => {
    setSelectedMonth(value);

    const budget = monthlyBudgets[value] || {
      total: 0,
      categories: {},
    };

    setCategoryBudgets(budget.categories || {});
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!Number.isFinite(totalBudget) || totalBudget <= 0) {
      alert("Please enter at least one valid category budget.");
      return;
    }

    for (const category of categories) {
      const amount = Number(categoryBudgets[category] || 0);

      if (!Number.isFinite(amount) || amount < 0) {
        alert(`Please enter a valid budget for ${category}.`);
        return;
      }
    }

    try {
      await saveMonthlyBudget(selectedMonth, {
        total: totalBudget,
        categories: categoryBudgets,
      });

      alert("Budget saved successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const formatAmount = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN")}`;

  const getProgress = (spent, budget) =>
    budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;

  const getStatus = (spent, budget) => {
    if (!budget) return "No budget set";
    if (spent > budget) return "Budget exceeded";
    if (spent >= budget * 0.8) return "Approaching limit";
    return "Within budget";
  };

  return (
    <DashboardLayout>
      <main className="budget-main">
        <header className="budget-header">
          <div>
            <h1>Budget Management</h1>
            <p>Plan your spending and track your monthly limits.</p>
          </div>

          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => handleMonthChange(e.target.value)}
          />
        </header>

        <section className="budget-summary">
          <div className="budget-summary-card">
            <span>Monthly Budget</span>
            <h2>{formatAmount(totalBudget)}</h2>
          </div>

          <div className="budget-summary-card">
            <span>Total Spent</span>
            <h2>{formatAmount(totalSpent)}</h2>
          </div>

          <div className="budget-summary-card">
            <span>Remaining Budget</span>
            <h2>
              {formatAmount(totalBudget - totalSpent)}
            </h2>
          </div>
        </section>

        <form className="budget-form" onSubmit={handleSave}>
          <h2>Set Your Monthly Budget</h2>

          <label>Overall Monthly Budget (₹)</label>
          <input
            type="number"
            value={totalBudget}
            readOnly
            className="calculated-budget-input"
          />
          <small>
            Automatically calculated from your category-wise budgets.
          </small>

          <h2>Category-wise Budgets</h2>

          <div className="category-budget-grid">
            {categories.map((category) => (
              <div className="category-budget-field" key={category}>
                <label>{category} (₹)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={categoryBudgets[category] ?? ""}
                  onChange={(e) =>
                    setCategoryBudgets((previous) => ({
                      ...previous,
                      [category]: e.target.value,
                    }))
                  }
                  placeholder="Optional"
                />
              </div>
            ))}
          </div>

          <button type="submit" className="save-budget-button">
            Save Budget
          </button>
        </form>

        <section className="budget-progress-section">
          <h2>Spending Progress</h2>

          <div className="budget-progress-card">
            <div className="budget-progress-heading">
              <strong>Overall Budget</strong>
              <span>{getStatus(totalSpent, totalBudget)}</span>
            </div>

            <div className="budget-progress-track">
              <div
                className={`budget-progress-fill ${
                  totalSpent > totalBudget ? "over-budget" : ""
                }`}
                style={{
                  width: `${getProgress(totalSpent, totalBudget)}%`,
                }}
              />
            </div>

            <p>
              {formatAmount(totalSpent)} spent of{" "}
              {formatAmount(totalBudget)}
            </p>
          </div>

          {categories.map((category) => {
            const budget = Number(categoryBudgets[category] || 0);
            const spent = getCategorySpent(category);

            return (
              <div className="budget-progress-card" key={category}>
                <div className="budget-progress-heading">
                  <strong>{category}</strong>
                  <span>{getStatus(spent, budget)}</span>
                </div>

                <div className="budget-progress-track">
                  <div
                    className={`budget-progress-fill ${
                      budget > 0 && spent > budget
                        ? "over-budget"
                        : ""
                    }`}
                    style={{
                      width: `${getProgress(spent, budget)}%`,
                    }}
                  />
                </div>

                <p>
                  {formatAmount(spent)} spent
                  {budget > 0
                    ? ` of ${formatAmount(budget)}`
                    : " • No category budget set"}
                </p>
              </div>
            );
          })}
        </section>
      </main>
    </DashboardLayout>
  );
}

export default Budget;
