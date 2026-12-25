
import { useState } from 'react'
import LoginForm from './components/LoginForm'
import ReviewList from './components/ReviewList'

function App() {
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  if (!user) {
    return <LoginForm onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <header>
        <h1>Welcome, {user.name}</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <ReviewList />
    </div>
  )
}

export default App

