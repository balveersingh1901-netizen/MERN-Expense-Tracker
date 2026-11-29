
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import DashboardLayout from "../components/DashboardLayout";
import { useExpense } from "../context/ExpenseContext";

function Dashboard() {
  const [selectedMonth, setSelectedMonth] = useState("thisMonth");

  const {
    incomeList,
    expenseList,
    deleteIncome,
    deleteExpense,
    monthlyBudgets,
  } = useExpense();

  const today = new Date();

  const selectedDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
  );

  if (selectedMonth === "lastMonth") {
    selectedDate.setMonth(selectedDate.getMonth() - 1);
  }

  const selectedMonthNumber = selectedDate.getMonth();
  const selectedYear = selectedDate.getFullYear();

  const selectedMonthKey = `${selectedYear}-${String(
    selectedMonthNumber + 1
  ).padStart(2, "0")}`;

  const formatAmount = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const isSelectedMonth = (item) => {
    const date = new Date(item.date);

    return (
      !isNaN(date.getTime()) &&
      date.getMonth() === selectedMonthNumber &&
      date.getFullYear() === selectedYear
    );
  };

  // Monthly income and expenses
  const monthlyIncome = incomeList
    .filter(isSelectedMonth)
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  const monthlyExpenses = expenseList
    .filter(isSelectedMonth)
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  const monthlySavings = monthlyIncome - monthlyExpenses;

  // All-time financial balance
  const totalIncome = incomeList.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );

  const totalExpenses = expenseList.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );

  const totalBalance = totalIncome - totalExpenses;

  // Monthly budget
  const selectedBudget = monthlyBudgets[selectedMonthKey] || {
    total: 0,
    categories: {},
  };

  const budgetTotal = Number(selectedBudget.total || 0);
  const budgetRemaining = budgetTotal - monthlyExpenses;

  const budgetPercentage =
    budgetTotal > 0
      ? (monthlyExpenses / budgetTotal) * 100
      : 0;

  // Weekly spending: days 1-7, 8-14, 15-21 and 22-end
  const weeklyExpenses = [0, 0, 0, 0];

  expenseList.filter(isSelectedMonth).forEach((item) => {
    const day = new Date(item.date).getDate();
    const weekIndex = Math.min(Math.floor((day - 1) / 7), 3);

    weeklyExpenses[weekIndex] += Number(item.amount || 0);
  });

  const maxWeeklyExpense = Math.max(...weeklyExpenses, 1);

  // Recent transactions
  const recentTransactions = [
    ...incomeList.map((item) => ({
      ...item,
      type: "income",
      title: item.source || "Income",
    })),
    ...expenseList.map((item) => ({
      ...item,
      type: "expense",
      title: item.category || "Expense",
    })),
  ]
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.date) -
        new Date(a.createdAt || a.date)
    )
    .slice(0, 5);

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) return;

    try {
      const id = item.id || item._id;

      if (item.type === "income") {
        await deleteIncome(id);
      } else {
        await deleteExpense(id);
      }
    } catch (error) {
      alert(error.message || "Unable to delete transaction.");
    }
  };

  const balanceStatus =
    totalBalance >= 0 ? "positive" : "negative";

  return (
    <DashboardLayout>
      <main className="dashboard-main">

        {/* HEADER */}
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Your personal financial overview.</p>
          </div>

          <div className="dashboard-month-selector">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              aria-label="Select dashboard month"
            >
              <option value="thisMonth">This Month</option>
              <option value="lastMonth">Last Month</option>
            </select>
          </div>
        </header>

        {/* SUMMARY CARDS */}
        <section className="summary-cards">

          <div className="summary-card">
            <div className="card-icon balance-icon">💰</div>
            <div>
              <span>Total Balance</span>
              <h2>{formatAmount(totalBalance)}</h2>
              <small className={`balance-status ${balanceStatus}`}>
                {balanceStatus === "positive"
                  ? "Positive balance"
                  : "Negative balance"}
              </small>
            </div>
          </div>

          <div className="summary-card">
            <div className="card-icon income-icon">↗</div>
            <div>
              <span>Monthly Income</span>
              <h2>{formatAmount(monthlyIncome)}</h2>
              <small>Selected month</small>
            </div>
          </div>

          <div className="summary-card">
            <div className="card-icon expense-icon">↘</div>
            <div>
              <span>Monthly Expenses</span>
              <h2>{formatAmount(monthlyExpenses)}</h2>
              <small>Selected month</small>
            </div>
          </div>

          <div className="summary-card">
            <div className="card-icon saving-icon">◎</div>
            <div>
              <span>Monthly Savings</span>
              <h2>{formatAmount(monthlySavings)}</h2>
              <small>
                {monthlyIncome > 0
                  ? `${Math.round(
                      (monthlySavings / monthlyIncome) * 100
                    )}% of monthly income`
                  : "No income recorded"}
              </small>
            </div>
          </div>

        </section>

        {/* MONTHLY BUDGET */}
        <section className="dashboard-box dashboard-budget-overview">
          <div className="box-header">
            <div>
              <h2>Monthly Budget</h2>
              <p>Track your spending against your monthly limit.</p>
            </div>

            <Link to="/budget">Manage Budget →</Link>
          </div>

          {budgetTotal > 0 ? (
            <>
              <div className="dashboard-budget-numbers">
                <div>
                  <span>Spent</span>
                  <h3>{formatAmount(monthlyExpenses)}</h3>
                </div>

                <div>
                  <span>Budget</span>
                  <h3>{formatAmount(budgetTotal)}</h3>
                </div>

                <div>
                  <span>Remaining</span>
                  <h3 className={budgetRemaining < 0 ? "budget-exceeded" : ""}>
                    {formatAmount(budgetRemaining)}
                  </h3>
                </div>
              </div>

              <div className="dashboard-budget-track">
                <div
                  className={`dashboard-budget-fill ${
                    budgetPercentage > 100
                      ? "budget-exceeded-fill"
                      : ""
                  }`}
                  style={{
                    width: `${Math.min(budgetPercentage, 100)}%`,
                  }}
                />
              </div>

              <p className="dashboard-budget-status">
                {budgetPercentage > 100
                  ? "You have exceeded your monthly budget!"
                  : budgetPercentage >= 80
                  ? "Warning: You have used 80% or more of your budget."
                  : `${Math.round(budgetPercentage)}% of your budget used.`}
              </p>
            </>
          ) : (
            <div className="dashboard-no-budget">
              <p>You haven't set a budget for this month.</p>
              <Link to="/budget">Set Your Budget</Link>
            </div>
          )}
        </section>

        {/* CHART AND TRANSACTIONS */}
        <section className="dashboard-grid">

          {/* WEEKLY SPENDING CHART */}
          <div className="dashboard-box spending-box">
            <div className="box-header">
              <div>
                <h2>Spending Overview</h2>
                <p>
                  {selectedMonth === "thisMonth"
                    ? "Your expenses this month"
                    : "Your expenses last month"}
                </p>
              </div>
            </div>

            {weeklyExpenses.every((amount) => amount === 0) ? (
              <p className="no-weekly-expenses">
                No expenses recorded for this month.
              </p>
            ) : (
              <div className="chart-placeholder">
                <div className="weekly-expenses">
                  {weeklyExpenses.map((amount, index) => {
                    const barHeight =
                      amount > 0
                        ? Math.max(
                            (amount / maxWeeklyExpense) * 140,
                            12
                          )
                        : 0;

                    return (
                      <div className="weekly-bar-item" key={index}>
                        <strong>{formatAmount(amount)}</strong>

                        <div className="bar-area">
                          <div
                            className="expense-bar"
                            style={{ height: `${barHeight}px` }}
                          />
                        </div>

                        <span>Week {index + 1}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* RECENT TRANSACTIONS */}
          <div className="dashboard-box transactions-box">
            <div className="box-header">
              <div>
                <h2>Recent Transactions</h2>
                <p>Your latest activity</p>
              </div>

              <Link to="/transactions">View All</Link>
            </div>

            {recentTransactions.length === 0 ? (
              <p className="no-transactions">
                No transactions yet.
              </p>
            ) : (
              recentTransactions.map((item, index) => (
                <div
                  className="transaction"
                  key={item.id || item._id || index}
                >
                  <div className="transaction-icon">
                    {item.type === "income" ? "💰" : "💸"}
                  </div>

                  <div className="transaction-details">
                    <strong>{item.title}</strong>
                    <span>
                      {new Date(item.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="transaction-right">
                    <strong
                      className={`amount ${
                        item.type === "income" ? "income" : "expense"
                      }`}
                    >
                      {item.type === "income" ? "+" : "-"}
                      {formatAmount(item.amount)}
                    </strong>

                    <button
                      className="delete-transaction"
                      onClick={() => handleDelete(item)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

        </section>

        {/* QUICK ACTIONS */}
        <section className="quick-actions">
          <h2>Quick Actions</h2>

          <div className="action-buttons">
            <Link to="/income" className="action-income">
              + Add Income
            </Link>

            <Link to="/expense" className="action-expense">
              − Add Expense
            </Link>

            <Link to="/transactions" className="action-transactions">
              📋 View Transactions
            </Link>
          </div>
        </section>

      </main>
    </DashboardLayout>
  );
}

export default Dashboard;
