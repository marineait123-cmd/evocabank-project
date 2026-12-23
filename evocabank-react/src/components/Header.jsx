import { NavLink } from "react-router-dom";
import useFavoritesStore from "../store/useFavoritesStore";

function Header() {
  const favorites = useFavoritesStore((state) => state.favorites);

  return (
    <header className="header">
      <div className="header-top">
        <NavLink to="/" className="logo">
          evoca<span>bank</span>
        </NavLink>

        <div className="header-contact">
          <span>+374 10 605555</span>
          <span>8444</span>

          <NavLink to="/login" className="login-header-btn">
            Մուտք
          </NavLink>

          <button type="button">EN</button>
        </div>
      </div>

      <nav className="navbar">
        <NavLink to="/">Գլխավոր</NavLink>
        <NavLink to="/loans">Վարկեր</NavLink>
        <NavLink to="/cards">Քարտեր</NavLink>
        <NavLink to="/deposits">Ավանդներ</NavLink>
        <NavLink to="/accounts">Հաշիվներ</NavLink>
        <NavLink to="/transfers">Փոխանցումներ</NavLink>
        <NavLink to="/securities">Արժեթղթեր</NavLink>

        <NavLink to="/favorites">
          ♥ Ընտրյալներ ({favorites.length})
        </NavLink>

        <NavLink to="/contacts">Կապ</NavLink>
      </nav>
    </header>
  );
}

export default Header;
