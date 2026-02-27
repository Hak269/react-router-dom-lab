import React from 'react'
import { useParams } from "react-router"
import axios from 'axios'
import { useState, useEffect } from "react"

function MailboxDetails() {
    const [mailbox, setMailbox] = useState(null)
    const {mailboxId} = useParams()

    async function getMailboxDetails(){
      const oneMailbox = await axios.get(import.meta.env.VITE_API_URL+'/mailboxes/' + mailboxId)
      setMailbox(oneMailbox.data)
  }

   useEffect(()=>{
        getMailboxDetails()
    },[])

  return (
    <div>
      <h1>Mailbox Details</h1>

      {mailbox ? (<>
          <h2>{mailbox.owner}</h2>
          <p>{mailbox.size}</p>
      </>) : (<h2>Loading...</h2>)}
    </div>  
    )
}

export default MailboxDetails