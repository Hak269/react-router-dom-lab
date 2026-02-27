import React from 'react'
import { Link } from 'react-router'
import './NavBar.css'

function Navbar() {
  return (
    <div id='navBar'>
        <Link to='/'>Home</Link>
        <Link to='/mailboxes'>Mailbox</Link>
        <Link to='/new-mailbox'>New Mailbox</Link>
    </div>
  )
}

export default Navbar