import { useState } from "react"


function App() {


  const[pass,setPass] = useState('makali');
  const[click,setClick] = useState(1);
  // const[count,setCount] = useState(5);
  const[text,setText] = useState('');

  // setInterval(function(){


  //    setCount((count)=>count-1);
  //   setClick(1);

  // },1000)


  function loginBtn(){

    

   if(pass==='makali'){
    setText(' Successfully Logged in');
   }

   

     else if(click===1){
    setText('Wrong Password');

    setClick((click)=>click+1);
   }


   else if(click===2){
    setText('Try again');

    setClick((click)=>click+1);
   }


   else if(click===3){
    setText('One more attempt will lock you');
    
    setClick((click)=>click+1);
   }
   
   else if(click===4){
   
    
    setClick((click)=>click+1);
   }

   


  }

  

  return (
    <>
      


   <div className="h-screen flex justify-center items-center">


  
   <div className="w-[500px] h-[350px] bg-black text-white flex flex-col justify-center items-center gap-8 p-8 rounded-xl">



   <div className="font-bold text-2xl">Login</div>

   <div className="w-full">

    <input onChange={(e)=> setPass(e.target.value)} className="w-full h-[50px] border-1 border-gray-500 rounded-md pl-2" placeholder="Enter Password" type="password" />

   </div>


   <div className="w-full">

   <button onClick={loginBtn} className="w-full h-[60px] bg-blue-600 text-white rounded-md">Login</button>

   </div>
    
  
<div className={`text-xl text-red-600 ${click==2 || click==3 || click==4? 'block' :'hidden'}`}>{text}</div>

 
  
<div className={`text-xl text-red-600 text-center ${click===5? 'block' :'hidden'}`}>

  <p>Too many attempts! Locked.</p>
  <p>Try again in </p>

  </div> 

   </div>



   </div>



    </>
  )
}

export default App
