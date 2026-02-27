import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import './MailboxList.css'
function MailboxList() {

  const [mailboxes, setMailboxes] = useState(null)
  let count = 0
  async function getAllMailBoxList(){
    const allMailbox = await axios.get(import.meta.env.VITE_API_URL+'/mailboxes')
    setMailboxes(allMailbox.data)
  }

  useEffect(()=>{
    getAllMailBoxList()
  },[])
  
  return (
    <div>
      <h1>Mailbox List</h1>
      { mailboxes ? (<>
      <div className='mboxs'>
        {mailboxes.map((mailbox)=> 
          <Link to={'/mailboxes/'+ mailbox._id } key={mailbox._id}>{mailbox.owner}</Link>
        )}
      </div>
      </>) : (<h2>Loading...</h2>)}
    </div>
  )
}

export default MailboxList