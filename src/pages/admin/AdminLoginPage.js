import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // простой временный пароль для входа в админку
    const ADMIN_PASSWORD = "benefit123";

    if (password === ADMIN_PASSWORD) {
      // можно сохранить флаг в localStorage
      localStorage.setItem("isAdmin", "true");
      navigate("/admin/dashboard");
    } else {
      setError("Неверный пароль");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Админ-панель — вход</h1>

      <form onSubmit={handleLogin}>
        <p>Введите пароль администратора:</p>
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Войти</button>

        {error && (
          <p style={{ color: "red", marginTop: "10px" }}>
            {error}
          </p>
        )}
      </form>
    </div>
  );
}