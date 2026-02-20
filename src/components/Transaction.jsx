import React from "react"

const Transaction = ({ transactions }) => {
  return (
    <>
      <ul className="list-none container mx-auto">
        {transactions.map((transaction) => (
          <li
            key={transaction.id}
            className={`p-2 m-2 ${transaction.amount > 0 ? "bg-green-100" : "bg-red-100"}`}
          >
           <span className="ml-4"> {transaction.text}</span>
            <span className="float-right mr-4">${transaction.amount}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Transaction
