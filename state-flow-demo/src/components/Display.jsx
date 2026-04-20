function Display({ text }) {
  return (
    <div style={{ border: '2px solid green', padding: '10px', margin: '10px' }}>
      <h3>Display Component (Output)</h3>
      {/* Renders the state passed down from the Parent */}
      <p>Current State: <strong>{text}</strong></p>
    </div>
  );
}

export default Display;