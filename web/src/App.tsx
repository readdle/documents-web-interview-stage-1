import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

function App() {
  const [people] = useState([])

  const handleAddPerson = (event: FormEvent<HTMLFormElement>) => {
    const data = new FormData(event.target as HTMLFormElement)
    const [name, age] = data.values()

    people.push([name, age])
  }

  return (
    <div className="container">
      <form onSubmit={handleAddPerson} className="form">
        <div>
          <input type="text" placeholder="Person's name" name="name" />
          <input type="number" placeholder="Person's age" name="age" />
        </div>
        <button>Add Person</button>
      </form>
      <div>
        {people.map((person, index) => (
          <>
            <div className="row">
              <p>{index + 1}.</p>
              <p>{person}</p>
            </div>
          </>
        ))}
      </div>
    </div>
  )
}

export default App
