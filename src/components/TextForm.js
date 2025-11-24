import React, { useState } from 'react'

export default function TextForm(props) {
  const [text, setText] = useState("");

  const handleOnChange = (event) => {
    // console.log("on change");
    setText(event.target.value)
    
  }

  const handleOnClick = () => {
    // console.log("button was clicked" + text);
    let newText = text.toUpperCase()
    setText(newText)
    props.showAlert("Converted to uppercase", "success")
  }

  const handleOnClick2 = () => {
    // console.log("button was clicked" + text);
    let newText = text.toLowerCase()
    setText(newText)
    props.showAlert("Converted to lowercase", "success")

    
  }

  const handleClearClick = () => {
    // console.log("button was clicked" + text);
    let newText = "";
    setText(newText)
  }

  

   const handleSenClick= () => {
    // console.log("button was clicked" + text);
    let newText = ""
    setText(newText)
  }

  //Question 

  const handleCopy = () => {
    let newText = document.querySelector("#myBox");
    newText.select();
    navigator.clipboard.writeText(newText.value);
  }



  return (
   <>
      <div className="container" style={{color:props.mode === 'light' ? "black" : 'white'}}>
          <div className="form-floating">
            <h1>{props.heading}</h1> 
            <textarea className="form-control" value={text} 
            style = {{backgroundColor: props.mode === 'light' ? "grey" : 'white', color : props.mode === 'dark' ? "black" : 'white', height: '150px' }}
            id="myBox" onChange={handleOnChange} ></textarea>
            <button className="btn btn-primary mt-2" onClick={handleOnClick}>
              convert to uppercase</button>
            <button className="btn btn-primary mt-2 mx-2" onClick={handleOnClick2}>
              convert to lowercase</button>
            <button className="btn btn-primary mt-2 mx-2" onClick={handleClearClick}>
              Clear the text</button>
            <button className="btn btn-primary mt-2 mx-2" onClick={handleSenClick}>
              Count the sentence</button>
            <button className="btn btn-primary mt-2 mx-2" onClick={handleCopy}>
              Copy the text</button>
          </div>
        </div>
        <div className="container mt-4" style={{color:props.mode === 'light' ? "black" : 'white',color:props.mode === 'light' ? "black" : 'white'}}>
            <h1>Your Text summary</h1>
            <p>{text.split(" ").length} words and {text.length} characters</p>
            <p>{0.008 * text.split(" ").length } Minutes to read</p>
            <h3>Preview</h3>
            <p>{text.length>0?text : "Enter some text to preview here"}</p>

        </div>

   </>
  )
  }