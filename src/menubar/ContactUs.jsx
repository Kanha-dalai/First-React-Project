import React from 'react'
import {useState} from 'react'
const Contact = () => {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = (e) =>{
    e.preventDefault();
    alert('Form Submitted Successfully')
    console.log(name,email,phone,password);
  }


  return (
    <form onSubmit={handleSubmit}>
      <div>
        Name : <input type="text" name="name" value={name} onChange={(e)=>setName(e.target.value)}/>
      </div>
      <div>
        Email : <input type="email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
      </div>
      <div>
        Phone/Mobile : <input type="number" name="phone" value={phone} onChange={(e)=>setPhone(e.target.value)}/>
      </div>
      <div>
        Password : <input type="password" name="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
      </div>
      <div>
        <input type="submit" name="Submit"/> 
        <input type="reset" name="Clear"/>
      </div>
    </form>  
  )
}

export default Contact
