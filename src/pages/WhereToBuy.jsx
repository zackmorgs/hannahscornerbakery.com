const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const main = {
  name: "The Scale House Market",
  street: "4422 E 8th Ave",
  city: "Spokane Valley, WA"
};

// Wholesale partners
const wholesale = [
  { name: "PNW ExpressGo", address: "12709 E. Mirabeau Pkwy, Building B, Suite 50, Spokane Valley, WA 99216" },
  { name: "HoneySpell Cafe", address: "10115 N Newport Hwy A, Spokane, WA 99218" }
];

export default function WhereToBuy() {
  return (
    <div className="page">
      <header id="where_hero" className="hero text-center">
        <div className="content">
          <h1>Where to Buy</h1>
          <hr className="rule-sm" />
          <p className="tagline">Find Our Baked Goods Near You</p>
        </div>
      </header>
      <section id="where">
        <div className="content">
          <h2>Our Bakery</h2>
          <ul className="contact-list">
            <li className="contact-card">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="3rem" width="3rem" fill="currentColor"><path d="M13.41,11.41Q14,10.83 14,10q0-0.83-0.59-1.41T12,8T10.59,8.59T10,10t0.59,1.41T12,12t1.41-0.59ZM12,19.35q3.05-2.8 4.53-5.09Q18,11.98 18,10.2q0-2.73-1.74-4.46Q14.53,4 12,4T7.74,5.74Q6,7.47 6,10.2q0,1.78 1.48,4.06T12,19.35ZM12,22q-4.02-3.43-6.01-6.36T4,10.2Q4,6.45 6.41,4.22T12,2t5.59,2.22T20,10.2q0,2.5-1.99,5.44Q16.03,18.58 12,22Zm0-12Z"/></svg>
              <h3>{main.name}</h3>
              <address>
                {main.street}
                <br />
                {main.city}
              </address>
              <a
                className="btn"
                href={mapUrl(`${main.name} ${main.street} ${main.city}`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions
              </a>
              <p className="where-note">
                Our licensed kitchen and home base. Order directly from us here.
              </p>
            </li>
          </ul>

          <h2>Also Available At</h2>
          <ul className="contact-list">
            {wholesale.map(({ name, address }) => (
              <li key={name} className="contact-card">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="3rem" width="3rem" fill="currentColor"><path d="M13.41,11.41Q14,10.83 14,10q0-0.83-0.59-1.41T12,8T10.59,8.59T10,10t0.59,1.41T12,12t1.41-0.59ZM12,19.35q3.05-2.8 4.53-5.09Q18,11.98 18,10.2q0-2.73-1.74-4.46Q14.53,4 12,4T7.74,5.74Q6,7.47 6,10.2q0,1.78 1.48,4.06T12,19.35ZM12,22q-4.02-3.43-6.01-6.36T4,10.2Q4,6.45 6.41,4.22T12,2t5.59,2.22T20,10.2q0,2.5-1.99,5.44Q16.03,18.58 12,22Zm0-12Z"/></svg>
                <h3>{name}</h3>
                {address ? (
                  <>
                    <address>{address}</address>
                    <a className="btn" href={mapUrl(`${name} ${address}`)} target="_blank" rel="noopener noreferrer">
                      Get directions
                    </a>
                  </>
                ) : (
                  <span>Address coming soon</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
