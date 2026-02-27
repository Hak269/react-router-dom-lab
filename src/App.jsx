import React from 'react'
import { Routes, Route } from 'react-router'
import Navbar from './components/NavBar/NavBar'
import MailboxDetails from './pages/MailboxDetails/MailboxDetails' 
import MailboxList from './pages/MailboxList/MailboxList'
import MailboxForm from './pages/MailboxForm/MailboxForm'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<main><h1>Post Office</h1></main>}/>
        <Route path='/mailboxes' element={<MailboxList />}/>
        <Route path='/new-mailbox' element={<MailboxForm />}/>
        <Route path='/mailboxes/:mailboxId' element={<MailboxDetails />}/>
      </Routes>
    </div>
  )
}

export default App