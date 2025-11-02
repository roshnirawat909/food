/*import React from 'react'
import AppRoutes from '../router/AppRoutes'

/*const Header = () => {

  return (
    <AppRoutes/>
  )
}

export default Header */

import React from 'react'
import Navigation from '../router/Navigation'

const Header = () => {
    return (
        <div>
            <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-10">              
                    <div >
                      <Navigation />  
                    </div>
            </header>
        </div>
    )
}

export default Header