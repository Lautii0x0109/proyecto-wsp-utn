import React from 'react'
import './App.css'
import ContactOptionWhatsapp from './contactoptionws.jsx'

export default function App() 
{
  return (
    <div>
      

      <ContactOptionWhatsapp
        url_profile="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Spider-Man.jpg/960px-Spider-Man.jpg?utm_source=es.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
        name="John Smith"
        last_message_time="08:27"
        is_pinned={true}
        unread_messages={5}
        last_message_content="testing"
      />

    </div>
  )
}