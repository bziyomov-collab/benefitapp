export default function Header() {
  return (
    <header style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <h1>BenefitApp</h1>
    </header>
  );
}import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="header">
      <h2>BenefitApp</h2>

      <div className="nav">
        <Link to="/">Главная</Link>
        <Link to="/companies">Компании</Link>
        <Link to="/login">Войти</Link>
        <Link to="/admin">Админ</Link>
      </div>
    </div>
  );
}