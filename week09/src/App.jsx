
import { useState } from 'react'
import Q1 from '../questions/Q1.jsx'
import Q2 from '../questions/Q2.jsx'
import Q3 from '../questions/Q3.jsx'
import Q4 from '../questions/Q4.jsx'
import Q5 from '../questions/Q5.jsx'

function App() {
  const [activeQuestion, setActiveQuestion] = useState(1)

  const renderQuestion = () => {
    switch (activeQuestion) {
      case 1:
        return <Q1 />
      case 2:
        return <Q2 />
      case 3:
        return <Q3 />
      case 4:
        return <Q4 />
      case 5:
        return <Q5 />
      default:
        return <Q1 />
    }
  }

  return (
    <div className="app">
      <h1>React Native Reflection</h1>

      <nav>
        {[1, 2, 3, 4, 5].map((number) => (
          <button
            key={number}
            onClick={() => setActiveQuestion(number)}
            style={{
              backgroundColor:
                activeQuestion === number ? '#a51c30' : '#dddddd',
              color: activeQuestion === number ? 'white' : 'black',
              padding: '10px 20px',
              margin: '5px',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Q{number}
          </button>
        ))}
      </nav>

      <main>
        {renderQuestion()}
      </main>
    </div>
  )
}

export default App
