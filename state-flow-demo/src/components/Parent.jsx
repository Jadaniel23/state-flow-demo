import { useState } from 'react';
import Child from './Child';
import Display from './Display';

function Parent() {
  // Subtask 2.1: Create Parent State
  const [sharedText, setSharedText] = useState("Waiting for input...");

  // Subtask 3.1: Callback Function
  const handleStateChange = (newText) => {
    setSharedText(newText);
  };

  return (
    <div style={{ border: '2px solid red', padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Parent Component</h2>
      <p>I hold the state and pass it down!</p>

      {/* Pass the updater FUNCTION to the Child */}
      <Child onUpdateText={handleStateChange} />

      {/* Pass the actual DATA to the Display */}
      <Display text={sharedText} />
    </div>
  );
}

export default Parent;