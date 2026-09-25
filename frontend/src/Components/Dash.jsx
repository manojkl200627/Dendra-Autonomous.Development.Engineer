import React, { useContext } from 'react'
import { AppContext } from '../assets/AppContexts'
import HOme from './HOme'
import History from './history'

const Dash = () => {

  const { positionofnav } = useContext(AppContext)

  return (
    <>

      <div style={{display: positionofnav === "home" ? "block" : "none"}}>
        <HOme />
      </div>

      <div style={{display: positionofnav === "profile" ? "block" : "none"}}>
        <History />
      </div>

    </>
  )
}

export default Dash