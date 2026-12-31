import {useState, useEffect, useRef} from "react";

function App() {

  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);

  const [targetOverview, setTargetOverview] = useState("");
  const [targetTo, setTargetTo] = useState("");
  const [targetFrom, setTargetFrom] = useState("");
  const [targetAmount, setTargetAmount] = useState(0);
  const [targetconvertedAmount, setTargetConvertedAmount] = useState(0);

  const [userEmail, setUserEmail] = useState("");

  const [isFormVisible, setFormVisible] = useState(false);

  const targetFormRef = useRef(null);

  function convertCurrency(){

  }

  function saveTargetPreference(){

  }

  function showDialogue(){
    targetFormRef.current.showModal();
    setFormVisible(true);
  }

  function hideDialogue(){
    targetFormRef.current.close();
    setFormVisible(false);
  }

  function toggleTargetDisplay(){


  }

  return (
      <main>
        <h1>currency conversion and alert system</h1>
        <h2>get real-time alerts on currency market value</h2>
        <div>
            <button onClick={showDialogue} className="createTargetBtn">Create Target</button>
        </div>
        <div className="conversion-box">
          <div className="conversion-display">
            <p><span className="from">{to}{amount}</span> = <span className="from">{from}{convertedAmount}</span></p>
          </div>
          <form action="">
          <div className="amount">
            <label htmlFor="amount">Enter Amount: </label>
            <input type="number" name="amount" id="amount" value={amount} onChange={e => setAmount(e.target.value)} required/>
          </div>
          <div className="conversion-from">
            <label htmlFor="from">Convert From: </label>
            <input type="search" name="from" id="from" value={from} onChange={e => setFrom(e.target.value)} placeholder="British Pounds (£)" required/>
          </div>
          <div className="conversion-to">
            <label htmlFor="to">Convert To: </label>
            <input type="search" name="to" id="to" value={to} onChange={e => setTo(e.target.value)} placeholder="Ghana Cedis" required/>
          </div>

          <div>
            <button onSubmit={convertCurrency} className="convertBtn">Convert</button>
          </div>
      </form>

        </div>

        <div className="target-box">
          
          <p className="target-overview">{targetOverview}</p>

          <dialog className="set-target" ref={targetFormRef}>
            <button onClick={hideDialogue}>Close</button>
            <form action="">
              <h3>Target Threshold Form</h3>
              <h4>set target and be alerted when target threshold is hit</h4>
              <div className="conversion-display">
            <p><span className="from">{targetTo}{targetAmount}</span> = <span className="from">{targetFrom}{targetconvertedAmount}</span></p>
          </div>
          <div className="amount">
            <label htmlFor="target-amount">Enter Target Threshold: </label>
            <input type="number" name="target-amount" id="target-amount" value={targetAmount} onChange={e => setTargetAmount(e.target.value)} placeholder="15.00" required/>
          </div>
          <div className="conversion-from">
            <label htmlFor="target-from">Convert From: </label>
            <input type="search" name="from" id="target-from" value={targetFrom} onChange={e => setTargetFrom(e.target.value)} placeholder="Ghana Cedis" required/>
          </div>
          <div className="conversion-to">
            <label htmlFor="target-to">Convert To: </label>
            <input type="search" name="to" id="target-to" value={targetTo} onChange={e => setTargetTo(e.target.value)} placeholder="British Pounds" required/>
          </div>
          <div className="conversion-to">
            <label htmlFor="email">Send Alerts To: </label>
            <input type="email" name="email" id="email" value={userEmail} onChange={e => setUserEmail(e.target.value)} placeholder="someone@email.com" required/>
          </div>
            <button type="submit" onSubmit={saveTargetPreference}>Save Target</button>
            </form>
          </dialog>

        </div>
      </main>


  );
   
}

export default App
