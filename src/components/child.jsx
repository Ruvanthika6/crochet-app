// src/components/Child.jsx
function Child({ message }) {
  return (
    <div className="child-box">
      <h3>Child Component</h3>
      <p>{message}</p>
    </div>
  );
}

export default Child;
