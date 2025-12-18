import { useState, useCallback, useEffect, useRef } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [length, setLength] = useState(8);
  const [numAllowd, setNumAllowd] = useState(false);
  const [charAllowd, setCharAllowd] = useState(false);
  const [password, setPassword] = useState("");

  //useRef hook

  const passwordRef = useRef(null)

  //useCallback is a react hook that lets you cache a function definition between re-renders
  // const cacheFn = useCallback (fn, dependencies)
  // dependencies like numbers, characters
  // useCall back having two arguments first is function and another is array.
  //useEffect is a React hook that lets you synchronize a component with an external system
  //useRef returns a mutable references object whose current property is initalized to the passed arguments 
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmonpqurstuvwxyz";

    if (numAllowd) str += "0123456789";
    if (charAllowd) str += "!@#$%^&*-_=+[]{}~`";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1); //return a char array index value
      pass += str.charAt(char); //when the loop is end we got some value on pass
    }

    setPassword(pass);
  }, [length, numAllowd, charAllowd, setPassword]);
  //not a compair to useEffect array, we can talk about optimize

  const copyPasswordToClipboard = useCallback (()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,8);
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{
    passwordGenerator()
  }, [length, numAllowd,charAllowd,passwordGenerator])
  //kuch bhi change hoto dubara se run kr do

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700">
        <h1 className="text-center text-white my-3">Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-5 bg-white "
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button 
          onClick={copyPasswordToClipboard}
          className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">
            Copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numAllowd}
              id="numberInput"
              onChange={() => {
                setNumAllowd((prev) => !prev); //previour value ko reverse krdo
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charAllowd}
              id="charInput"
              onChange={() => {
                setCharAllowd((prev) => !prev); //previour value ko reverse krdo
              }}
            />
            <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;