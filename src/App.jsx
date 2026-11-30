import { useState } from "react";
import Calendar from 'react-calendar';
import "react-calendar/dist/Calendar.css";
import AddTask from "./components/addTask";

const App = () => {

  const [value, onChange] = useState(new Date());

  return (
    <>
    <div>
      <Calendar onChange={onChange} value={value} />
      
      <AddTask />
    </div>
    </>
  )
}

export default App;