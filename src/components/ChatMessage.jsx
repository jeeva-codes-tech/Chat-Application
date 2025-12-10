import React from 'react'

export default function ChatMessage({text, name, logo, email, user}) {
  return (
    <div className={`d-flex ${email === user.email && 'justify-content-end'}`}>
      {
        user.email === email ? (
          <>
          
          <div className='message-name'>{name}</div>
           <span className="message-right">
            
           <span className="message-text">{text}</span>
           <img src="https://www.grabadeal.in/image/cache/catalog/Smiley%20Cushions/Man%20SHrugging%20emoji%20cushion-800x800.jpg" alt="logo" className="logo-icon" />
           </span>
           </>
          )  :(

           <span className="message-left">
          <img src="https://www.grabadeal.in/image/cache/catalog/Smiley%20Cushions/Man%20SHrugging%20emoji%20cushion-800x800.jpg" alt="logo" className="logo-icon" />
          <span className="message-text">{text}</span>
           </span> 
           )}
      
    
    </div>
  );
}
