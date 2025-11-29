import { useNavigate } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1 className="home-title">
        Лучшие бонусы, скидки и акции — в одном приложении!
      </h1>

      <div className="section-box">
        <h3 className="section-title">
          <span>🔍</span> Поиск предложений
        </h3>
        <button className="action-btn" onClick={() => navigate("/companies")}>
          Показать компании
        </button>
      </div>

      <div className="section-box">
        <h3 className="section-title">
          <span>🎁</span> Ваши бонусы
        </h3>
        <button className="action-btn" onClick={() => navigate("/login")}>
          Войти
        </button>
      </div>
    </div>
  );
}