export default function Sidebar({ items }) {
  return (
    <div
      style={{
        width: "200px",
        borderRight: "1px solid #ddd",
        padding: "12px"
      }}
    >
      {items.map((item, index) => (
        <div key={index} style={{ marginBottom: "8px" }}>
          {item}
        </div>
      ))}
    </div>
  );
}
