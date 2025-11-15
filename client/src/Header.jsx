import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { UserContext } from './UserContext'


function Header() {
  const { setUserInfo, userInfo } = useContext(UserContext)
  useEffect(() => {
    fetch('http://localhost:3000/profile', {

      credentials: 'include'
    }).then(response => {
      if (response.ok) {
        response.json().then(userInfo => {
          setUserInfo(userInfo)
        })
      } else {
        setUserInfo({})
      }
    })
  }, [])

  function logout() {
    fetch('http://localhost:3000/logout', {
      credentials: 'include',
      method: 'POST'
    })
    setUserInfo({})
  }
  const username = userInfo?.username
  return (

    <div>
      <header>
        <Link to="/" className="logo">MyLogo</Link>
        <nav>
          {username && (
            <>
            
              <Link to="/create">Create new post</Link>
              <Link onClick={logout} >Logout</Link>
            </>
          )}
          {!username && (
            <>
              <Link to="./login">Login</Link>
              <Link to="./register">Register</Link>
            </>
          )}

        </nav>
      </header>

    </div>

  )
}

export default Header