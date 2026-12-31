import { useEffect, useState } from 'react'


function App() {

  const students = [
    {Name : "Aman" , age : 25},
    {Name : "Monu" , age : 21},
    {Name : "Prakash" , age : 32},
  ]

  useEffect(() => (
    alert(`Hi Aman, how are you?`)
  ))

  let [count, setCount] = useState(0);

  return(
    <>
    {/* we have to welcome all the member of the list */}
    {students.map((student)=>(
      <p>Welcome {student.Name}, age : {student.age}</p>
    ))}

    <h1>Counter App</h1>
    <h3>Current Count: {count}</h3>

    <button onClick={() => setCount(count+1)}>Increament</button>
    <button onClick={() => {if(count>0) setCount(count-1)}}>Decreament</button>
    <button className="reset" onClick={() => setCount(0)}>Reset</button>

    {count%2 === 0 ? `even` : `odd`}

    </>
  )
}

export default App
