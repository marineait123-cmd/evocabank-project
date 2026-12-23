function Contacts() {
  return (
    <div className="page">
      <section className="page-hero">
        <h1>Կապ մեզ հետ</h1>
        <p>Մենք միշտ պատրաստ ենք պատասխանել ձեր հարցերին։</p>
      </section>

      <section className="services-grid">
        <div className="service-card">
          <h3>Հեռախոս</h3>
          <p>+374 10 605555</p>
          <p>+374 98 205555</p>
          <p>8444</p>
        </div>

        <div className="service-card">
          <h3>Էլեկտրոնային փոստ</h3>
          <p>info@evoca.am</p>
        </div>

        <div className="service-card">
          <h3>Հասցե</h3>
          <p>Երևան, Հայաստան</p>
        </div>
      </section>
    </div>
  );
}

export default Contacts;