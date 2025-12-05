import React from 'react'

const Testing = () => {

  const fruit = 'grape'
  const r = 10
  const s = 40
  const names = ['ade', 'sira', 'sido', 'diwo']
  const loggedIn = false

  return (
    <div>
      <h1>Testing</h1>
      <p className='text-5xl font-bold text-yellow-500'>hello {fruit} </p>
      <p>the sum of { s } and { r } is = {r + s}</p>
      <ul>
        {names.map((name, index) => (
          <li key={index}> {name} </li>
        ))}
      </ul>
      {loggedIn ? <h1> hello member</h1> : <h1> hello guest</h1> }
      
    </div>
  )
}

export default Testing
