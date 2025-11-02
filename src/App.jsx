import React from 'react'
import Navigation from './router/Navigation'
import AppRoutes from './router/AppRoutes'

const App = () => {
  return (
    <div>
      <Navigation/>
      <AppRoutes/>
    </div>
  )
}

export default App