import { useState } from "react"
import "./App.css"
import AddTransaction from "./components/AddTransaction"
import Balance from "./components/Balance"
import Header from "./components/Header"
import IncomeExpenses from "./components/incomeExpenses"
import Transaction from "./components/Transaction"

function App() {
  const [transactions, setTransactions] = useState([])

  const addTransactions = (transaction) => {
    setTransactions([...transactions, transaction])
  }

  const calculateBalance = () => {
    return transactions.reduce((acc, transaction) => acc + transaction.amount, 0)
  }

  const calculateIncome = () => {
    return transactions
      .filter((transaction) => transaction.amount > 0)
      .reduce((acc, transaction) => acc + transaction.amount, 0)
  }
  const calculateExpenses = () => {
    return transactions
      .filter((transaction) => transaction.amount < 0)
      .reduce((acc, transaction) => acc + transaction.amount, 0)
  }

  return (
    <>
      <Header />
      <Balance balance={calculateBalance()} />
      <IncomeExpenses income={calculateIncome()} expenses={calculateExpenses()} />
      <Transaction transactions={transactions} />
      <AddTransaction addTransactions={addTransactions} />
    </>
  )
}

export default App
