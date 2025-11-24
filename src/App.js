import { useActionState, useState } from 'react';
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
// import { 
  // BrowserRouter as Router, 
  // Switch, 
  // Route, 
  // Link,
  // Routes} from "react-router-dom";

function App() {

  const [mode, setMode] = useState("light")

  const [alert, setAlert] =useState("null")
  
  const showAlert = (message, type) => {
    setAlert({
      msg : message,
      type: type
    });

    setTimeout(() => {
      setAlert(null);
    }, 2000);
  }

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark")
      document.body.style.backgroundColor = "grey";
      showAlert("Light mode is enabled", "success");
      
    }else{
      setMode("light")
      document.body.style.backgroundColor = "white";
      showAlert("Dark mode is enabled", "success");

    }
  }
  return (
    <>

    <Navbar  title = "Textutils" 
            mode= {mode} toggleMode= {toggleMode}/>
            <Alert alert= {alert}/>
            <TextForm showAlert = {showAlert} heading = "Enter the text to analyze" 
                      mode= {mode} />   
                      
    </>

      // <Router>
      //       <Navbar  title = "Textutils" 
      //       mode= {mode} toggleMode= {toggleMode}/>
      //       <Alert alert= {alert}/>
      //       <div className="container my-3">
      //           <Routes>
      //               <Route path='/about' element={<About />} />
      //               <Route path='/'
      //                 element = {<TextForm 
      //                 showAlert = {showAlert} 
      //                 heading = "Enter the text to analyze" 
      //                 mode= {mode} />}
      //                 />
      //           </Routes>
      //       </div>
      // </Router>

  );
}


export default App;
