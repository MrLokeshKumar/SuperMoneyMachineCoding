import { useState, useCallback, useMemo } from "react";

export const useExpense = () => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expensesList, setExpensesList] = useState([]);

  // Memoize the expensive calculation function
  const getExpenseByCategory = useCallback((category) => {
    return expensesList
      .filter((item) => category === item?.category)
      .reduce((acc, item) => {
        return acc + parseInt(item?.amount);
      }, 0);
  }, [expensesList]);

  // Memoize the summary data to prevent recalculation on every render
  const expenseSummaryData = useMemo(() => {
    const food = getExpenseByCategory("FOOD");
    const entertainment = getExpenseByCategory("ENTERTAINMENT");
    const utilities = getExpenseByCategory("UTILITIES");
    console.log("@kumar food", food, entertainment, utilities);

    return {
      totalExpenses: food + entertainment + utilities,
      food,
      entertainment,
      utilities,
    };
  }, [getExpenseByCategory]);

  // Memoize event handlers to prevent child component re-renders
  const handleChangeDescription = useCallback((text) => {
    setDescription(text);
  }, []);

  const handleAddAmount = useCallback((text) => {
    setAmount(text);
  }, []);

  const handleChangeCategory = useCallback((text) => {
    setCategory(text);
  }, []);

  const handleAddExpense = useCallback(() => {
    // Basic validation - ensure all fields are filled
    if (!description.trim() || !amount.trim() || !category) {
      alert("Please fill in all fields");
      return;
    }

    const expense = {
      description,
      amount,
      category,
      expenseCreatedTime: Date.now(),
    };

    setExpensesList((expenses) => [...expenses, expense]);
    setAmount("");
    setCategory("");
    setDescription("");
  }, [description, amount, category]);

  return {
    expensesList,
    description,
    amount,
    category,
    onAddExpense: handleAddExpense,
    onChangeDescription: handleChangeDescription,
    onChangeAmount: handleAddAmount,
    onChangeCategory: handleChangeCategory,
    expenseSummaryData, // Return memoized data instead of function
  };
};
