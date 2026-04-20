function Child({ onUpdateText }) {
  return (
    <div style={{ border: '2px solid blue', padding: '10px', margin: '10px' }}>
      <h3>Child Component (Input)</h3>
      {/* Subtask 3.2: Event Handling */}
      <input
        type="text"
        placeholder="Type to update state..."
        onChange={(e) => onUpdateText(e.target.value)}
        style={{ padding: '8px', width: '90%' }}
      />
    </div>
  );
}

export default Child;