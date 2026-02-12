export default function Card({ title, children }) {
  return (
    <div
      style={{
        padding: "16px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        marginBottom: "12px"
      }}
    >
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}
