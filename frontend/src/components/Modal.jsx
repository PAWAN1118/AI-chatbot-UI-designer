export default function Modal({ title, content }) {
  return (
    <div
      style={{
        position: "fixed",
        top: "30%",
        left: "30%",
        width: "300px",
        padding: "20px",
        backgroundColor: "white",
        border: "1px solid #ddd",
        borderRadius: "8px"
      }}
    >
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
}
