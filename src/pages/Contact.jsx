const phone_number = "5092282308";
const email = "hannahscornerbakery@gmail.com";
const phone_display = `(${phone_number.slice(0, 3)}) ${phone_number.slice(3, 6)}-${phone_number.slice(6)}`;

export default function Contact() {
  return (
    <div className="page">
      <header id="contact_hero" className="hero text-center">
        <div className="content">
          <h1>Contact Us</h1>
          <hr className="rule-sm" />
          <p className="tagline">We'd Love to Hear From You</p>
        </div>
      </header>
      <section id="contact">
        <div className="content">
          <p>
            Feel free to reach out to us with any questions, comments, or inquiries. We're always happy to hear from our community and customers.
          </p>
          <ul className="contact-list">
            <li className="contact-card">
              <img src="/svg/icon-phone.svg" alt="" width="28" height="28" />
              <h2>Call or Text</h2>
              <a href={`tel:+1${phone_number}`}>{phone_display}</a>
            </li>
            <li className="contact-card">
              <img src="/svg/icon-email.svg" alt="" width="28" height="28" />
              <h2>Email</h2>
              <a href={`mailto:${email}`}>{email}</a>
            </li>
            <li className="contact-card">
              <img src="/svg/icon-location.svg" alt="" width="28" height="28" />
              <h2>Location</h2>
              <span>Spokane Valley, WA</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
