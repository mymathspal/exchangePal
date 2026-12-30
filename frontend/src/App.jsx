

function App() {

  return (
      <main>
        <h1>currency conversion and alert system</h1>
        <h2>get real-time alerts on currency market value</h2>
        <div className="conversion-box">
          <div className="conversion-display">
            <p><span className="from">{to}{amount}</span>=<span className="from">{from}{convertedAmount}</span></p>
          </div>
          <div className="conversion-from"></div>
          <div className="conversion-to"></div>
        </div>
      </main>

  );
   
}

export default App
