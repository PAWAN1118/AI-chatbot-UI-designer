export default function Chart({ title }) {
  return (
    <div
      style={{
        padding: "16px",
        border: "1px solid #ddd",
        borderRadius: "8px"
      }}
    >
      <h3>{title}</h3>
      <div>Mock Chart Visualization</div>
    </div>
  );
}
