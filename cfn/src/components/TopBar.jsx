function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__container">
        <div className="topbar__left">
          <span>📧 info@cfn.org.mx</span>
          <span>📞 +52 (55) 1234-5678</span>
        </div>
        <div className="topbar__right">
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="YouTube">YT</a>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
