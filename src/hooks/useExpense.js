import { useState } from "react";

export const useExpense = () => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expensesList, setExpensesList] = useState([]);

  const getExpenseByCategory = (category) => {
    return expensesList
      .filter((item) => category === item?.category)
      .reduce((acc, item) => {
        return acc + parseInt(item?.amount);
      }, 0);
  };

  const getExpenseSummary = () => {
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
  };

  const handleChangeDescription = (text) => {
    setDescription(text);
  };

  const handleAddAmount = (text) => {
    setAmount(text);
  };

  const handleChangeCategory = (text) => {
    setCategory(text);
  };

  const handleAddExpense = () => {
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
  };

  return {
    expensesList,
    description,
    amount,
    category,
    onAddExpense: handleAddExpense,
    onChangeDescription: handleChangeDescription,
    onChangeAmount: handleAddAmount,
    onChangeCategory: handleChangeCategory,
    getExpenseSummary,
  };
};
