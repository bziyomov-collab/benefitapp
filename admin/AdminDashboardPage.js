export default function AdminDashboard() {
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  if (!isAdmin) {
    return (
      <div style={{ padding: "30px" }}>
        <h1>Доступ запрещён</h1>
        <p>Сначала войдите в админ-панель.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Админ-панель</h1>
      <p>Добро пожаловать, администратор!</p>
    </div>
  );
}