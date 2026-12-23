function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="/" className="logo">evoca<span>bank</span></a>

        <div>
          <h3>Կապ մեզ հետ</h3>
          <p>+374 10 605555</p>
          <p>+374 98 205555</p>
          <p>8444</p>
        </div>

        <div>
          <h3>Հասցե</h3>
          <p>Երևան, Հայաստան</p>
        </div>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} Evocabank. Բոլոր իրավունքները պաշտպանված են։
      </p>
    </footer>
  );
}

export default Footer;