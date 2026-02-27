import React from 'react'
import axios from 'axios'
import { useNavigate } from "react-router"
import { useState } from 'react'

function MailboxForm() {

  const [formData, setFormData] = useState({
      owner: '',
      size: 'Small'
  })

  async function handleSubmit(event){
    event.preventDefault()
    console.log(formData)
    const createdMailbox = await axios.post(import.meta.env.VITE_API_URL+'/mailboxes',formData)
    navigate('/mailboxes')
  }
  const navigate = useNavigate()

  function handleChange(event){
    console.log(event.target.value)
      setFormData({ ...formData, [event.target.name]: event.target.value });
  }
    
  return (
    <div>
        <h1>New Mailbox</h1>

        <form onSubmit={handleSubmit}>
            <label htmlFor="owner">Enter a Boxholder</label>
            <input value={formData.owner} onChange={handleChange} type="text" name='owner' />
            <label htmlFor="size">Select a Box Size</label>
            <select onChange={handleChange} name="size" id="size">
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
            </select>
            <button>Submit</button>
        </form>
    </div>
  )
}

export default MailboxForm