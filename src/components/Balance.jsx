import React from "react"

const Balance = ({balance}) => {
  return (
    <>
      <div className="text-center ">
        <p className="text-xl">Your Balance</p>
        <h3 className="font-bold text-2xl">${balance}</h3>
      </div>
    </>
  )
}

export default Balance
