import React, { useState } from "react"

const AddTransaction = ({ addTransactions }) => {
  const [text, setText] = useState("")
  const [amount, setAmount] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (text === "" || amount === 0) return
    addTransactions({ id: Math.random(), text, amount: +amount })
    setText("")
    setAmount("")
  }

  return (
    <>
      <form onSubmit={handleSubmit} action="" className="flex flex-col items-center">
        <input
          type="text"
          value={text}
          placeholder="please add details"
          className="p-2 m-2 border border-indigo-500 "
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="number"
          value={amount}
          placeholder="enter your amount"
          className="p-2 m-2 border border-indigo-500"
          onChange={(e) => setAmount(e.target.value)}
        />
        <div>
          {" "}
          <button type="submit" className=" bg-blue-500 text-white py-2 px-4 rounded-md m-2">
            Add Amount
          </button>
        </div>
      </form>
    </>
  )
}

export default AddTransaction
