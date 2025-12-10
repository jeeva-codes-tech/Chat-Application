import { useState } from 'react'
import Chat from './components/Chat'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { initializeApp } from 'firebase/app'
import { getAuth, signInWithPopup } from 'firebase/auth'
import { GoogleAuthProvider } from 'firebase/auth'


const auth=getAuth();
const provider = new GoogleAuthProvider();
function App() {
  const [user, setUser] = useState(null)
  const handleSignIn = () =>
  {
    signInWithPopup(auth, provider)
    .then((result) => setUser(result.user))
    .catch((error) => console.log(error));
    
  
    
  };
  return (
   
      <div className="App">
        { user ?
       <Chat user={user} />
       : 
       <div className='p-5 text-center'>
       <div>
       <img src='https://wallpapers.com/images/high/professional-man-avatar-v60j7w7106qzeaya-2.png'
       alt='logo'
       width={400}
       height={400}
       className='pr-2'
       style={{borderRadius : 200}}
       />
        
       </div>
      <div>
        <button 
           className='btn btn-primary'
           style={{marginTop: "50px"}}
           onClick={handleSignIn}
           >
            Login
           </button>
           </div>
           </div>
   
}
</div>
)
}


export default App
