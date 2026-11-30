import { useState } from "react";
import Calendar from 'react-calendar';
import "react-calendar/dist/Calendar.css";

const App = () => {

  const [value, onChange] = useState(new Date());

  return (
    <>
    <div>
      <Calendar onChange={onChange} value={value} />
      
      <input type="text" className="border rounded"/>

    </div>
    </>
  )
}

export default App;