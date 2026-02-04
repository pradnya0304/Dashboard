import React from 'react'

const Message = () => {
  return (
    <>
     <h2>This is another component</h2> 
    
    <input type="text" placeholder="Enter your name" name="name"/>
    <br/><br/>
     
    <input type="textArea" placeholder="Enter your address" name="address"/>
    <br/><br/>

     <button type ="submit"> Submit</button> 
    </>
  )
}

export default Message
