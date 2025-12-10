import React, { useEffect, useState } from 'react'
import ChatMessage from './ChatMessage';

import {db} from '../config/firebase';
import {collection,addDoc,getDocs, onSnapshot, querySnapshotFromJSON} from "firebase/firestore";
export default function Chat({user})
{
    const[messages, setMessages]=useState([]);
    const[text, setText]=useState('');
    const messagesRef = collection(db, "messages")
    const handleSubmit=async ()=>
    {
      const date=new Date();
      await addDoc(messagesRef,
        {
            text:text,
            email:user.email,
            logo:user.photoUrl || null,
            name:user.displayName || 'Anonymous',
           
        }
       )
       setText("")
       setTimeout(()=>document.querySelector('#copyright').scrollIntoView({behavior:'smooth'}));
    };
    useEffect(() =>{
        const unsubscribe = onSnapshot(messagesRef, (quertSnapshot) =>
        {
            const newMessages=quertSnapshot.docs.map((doc) => doc.data()).sort((a, b) => a.date - b.date);
            setMessages(newMessages)
             setTimeout(()=>document.querySelector('#copyright').scrollIntoView({behavior:'smooth'}));
        });
        return ()=> unsubscribe();
    },[]);
    return(
       <div>
       <div  className=" justify-content-center">
        <h2 className="text-primary">Chat App</h2>
       </div>
        
        <div className="row mt-4">
            <div className="col-xl-4 col-lg-4 col-sm-3 col-2"></div>
            <div className="col-xl-4 col-lg-4 col-sm-6 col-8 chat-message">
                {messages.map((message) => (<ChatMessage {...message} user={user} />

                     ))}
            <div className='d-flex mt-2'>
                <input type="text" className='form-control' value={text} onChange={(e)=>setText(e.target.value)} />
                <button className='btn btn-secondary ms-3' onClick={handleSubmit}>send</button>

               
                </div>        
                
               <div id='copyright' className='mt-3'>
                Copyrights Reserved ft.jeevzz
                </div> 
            </div>

        </div>



        </div>

    );
}