import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { useAuth } from "./AuthContext";

const ExpenseContext = createContext(null);

const cleanRecord = (item) => ({ ...item, id: item._id || item.id });

export function ExpenseProvider({ children }) {
  const { user } = useAuth();
  const [incomeList, setIncomeList] = useState([]);
  const [expenseList, setExpenseList] = useState([]);
  const [monthlyBudgets, setMonthlyBudgets] = useState({});
  const [dataLoading, setDataLoading] = useState(false);

  useEffect(() => {
    let active = true;
    if (!user) {
      setIncomeList([]);
      setExpenseList([]);
      setMonthlyBudgets({});
      setDataLoading(false);
      return undefined;
    }

    setDataLoading(true);
    Promise.all([
      apiRequest("/transactions?type=income"),
      apiRequest("/transactions?type=expense"),
      apiRequest("/budgets"),
    ])
      .then(([incomeData, expenseData, budgetData]) => {
        if (!active) return;
        setIncomeList(incomeData.transactions.map(cleanRecord));
        setExpenseList(expenseData.transactions.map(cleanRecord));
        const budgetMap = {};
        budgetData.budgets.forEach((budget) => {
          budgetMap[budget.monthKey] = {
            total: budget.total,
            categories: budget.categories || {},
          };
        });
        setMonthlyBudgets(budgetMap);
      })
      .catch((error) => {
        if (active) console.error("Unable to load financial data:", error);
      })
      .finally(() => {
        if (active) setDataLoading(false);
      });

    return () => { active = false; };
  }, [user]);

  const addIncome = async (income) => {
    const data = await apiRequest("/transactions", {
      method: "POST",
      body: JSON.stringify({ ...income, type: "income" }),
    });
    const record = cleanRecord(data.transaction);
    setIncomeList((previous) => [record, ...previous]);
    return record;
  };

  const addExpense = async (expense) => {
    const data = await apiRequest("/transactions", {
      method: "POST",
      body: JSON.stringify({ ...expense, type: "expense" }),
    });
    const record = cleanRecord(data.transaction);
    setExpenseList((previous) => [record, ...previous]);
    return record;
  };

  const deleteIncome = async (id) => {
    await apiRequest(`/transactions/${id}`, { method: "DELETE" });
    setIncomeList((previous) => previous.filter((item) => item.id !== id));
  };

  const deleteExpense = async (id) => {
    await apiRequest(`/transactions/${id}`, { method: "DELETE" });
    setExpenseList((previous) => previous.filter((item) => item.id !== id));
  };

  const updateIncome = async (updatedIncome) => {
    const data = await apiRequest(`/transactions/${updatedIncome.id}`, {
      method: "PUT",
      body: JSON.stringify({ ...updatedIncome, type: "income" }),
    });
    const record = cleanRecord(data.transaction);
    setIncomeList((previous) => previous.map((item) => item.id === record.id ? record : item));
  };

  const updateExpense = async (updatedExpense) => {
    const data = await apiRequest(`/transactions/${updatedExpense.id}`, {
      method: "PUT",
      body: JSON.stringify({ ...updatedExpense, type: "expense" }),
    });
    const record = cleanRecord(data.transaction);
    setExpenseList((previous) => previous.map((item) => item.id === record.id ? record : item));
  };

  const saveMonthlyBudget = async (monthKey, budgetData) => {
    const data = await apiRequest("/budgets", {
      method: "PUT",
      body: JSON.stringify({ monthKey, ...budgetData }),
    });
    setMonthlyBudgets((previous) => ({
      ...previous,
      [monthKey]: { total: data.budget.total, categories: data.budget.categories || {} },
    }));
  };

  return (
    <ExpenseContext.Provider value={{
      incomeList, expenseList, monthlyBudgets, dataLoading,
      addIncome, addExpense, deleteIncome, deleteExpense,
      updateIncome, updateExpense, saveMonthlyBudget,
    }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpense() {
  const context = useContext(ExpenseContext);
  if (!context) throw new Error("useExpense must be used inside ExpenseProvider");
  return context;
}
