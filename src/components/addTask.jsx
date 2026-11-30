import { useEffect, useState } from "react";

const AddTask = () => {
  const [data, setData] = useState([]);
  const [dailyHabit, setDailyHabit] = useState("");
  const [inputBox, showInputBox] = useState(false);

  useEffect(() => {
    const habits = localStorage.getItem("habit");

    if (habits) {
      setData(JSON.parse(habits))
    } 
  }, []);

  const handleInputBox = () => {
    showInputBox(true)
  }

  const addNewHabit = (habit) => {
    if (habit.trim() === "") return;
    const newHabit = {
      "id": Date.now(),
      "text": habit, 
      "completed": false,
    }
    const updatedData = [...data, newHabit]
    setData(updatedData)
    localStorage.setItem("habit", JSON.stringify(updatedData))
  }

  const checkHabitDone = (habit) => {
    const habitToCheck = data.filter((habits) => habits.id === habit.id)
    const filteredHabits = data.filter((habits) => habits.id != habit.id)

    habitToCheck[0].completed = !(habitToCheck[0].completed);

    const updatedHabits = [...filteredHabits, ...habitToCheck]
    setData(updatedHabits)
    localStorage.setItem("habit", JSON.stringify(updatedHabits))    
  }

  const updateHabit = (habit) => {
    const habitToUpdate = data.filter((habits) => habits.id === habit.id)
    
  }

  const deleteHabit = (habit) => {
    const updatedHabits = data.filter((habits) => habits.id !== habit.id)
    setData(updatedHabits)
    localStorage.setItem("habit", JSON.stringify(updatedHabits))
  }

  return (
    <>
      {data.map((habit) => (
        <div key={habit.id} className="grid grid-cols-3">
          <p className="text-lg">{habit.text}</p>
          <button className="border" onClick={() => checkHabitDone(habit)}></button>
          <p className="text-lg">{habit.completed === true ? "Done" : "Not Done"}</p>

        </div>
      ))}

      <button onClick={handleInputBox} className="border">+</button>

      {
      inputBox === true && 
      <div>
        <input 
        type="text" 
        className="border rounded" 
        onChange={(e) => setDailyHabit(e.target.value)}
        value={dailyHabit}
        
        />
        <button onClick={() => addNewHabit(dailyHabit)}>
          Add
        </button>
      </div>
      }

    </>
  )
}

export default AddTask;