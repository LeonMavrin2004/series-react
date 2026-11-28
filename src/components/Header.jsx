
function Header({platform, series}) {

  return (
    <header className="header">
      <h1 className="header__logo">{platform}</h1>
      <p className="header__count">סדרות בקטלוג {series.length}</p>
    </header>
  );
}

export default Header;