import { useState } from 'react'

export default function App() {
  const [started, setStarted] = useState(false)

  return (
    <div style={{padding:40,fontFamily:'sans-serif'}}>
      <h1>🎯 SJPT Trainer</h1>

      {!started && (
        <button onClick={()=>setStarted(true)}>Start</button>
      )}

      {started && (
        <div>
          <p>自己紹介をしてください。</p>
        </div>
      )}
    </div>
  )
}
