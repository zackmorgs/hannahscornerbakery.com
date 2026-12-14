import { Link } from "react-router-dom";

const sections = [
  {
    title: "Made to Be Shared",
    body: [
      "Good baked goods have a way of making ordinary moments feel special. They're there for morning coffee, afternoon pick-me-ups, celebrations, and everything in between.",
      "We're grateful for the opportunity to share our baking with our community and through local partners.",
    ],
  },
  {
    title: "Part of Our Community",
    body: [
      "We love being connected to the local food community. Our products have been featured through local businesses and markets, including The Scale House Market and other Spokane-area cafés.",
      "It's relationships like these that make being a local bakery so rewarding.",
    ],
  },
  {
    title: "Come Say Hello",
    body: [
      "Whether you've discovered us through a local market, found us through a friend, or are just discovering Hannah's Corner Bakery for the first time, we're glad you're here.",
      "There's always room for something sweet!",
    ],
  },
];

export default function About() {
  return (
    <div className="page">
      <header id="about_hero" className="hero text-center">
        <div className="content">
          <h1>About Us</h1>
          <hr className="rule-sm" />
          <p className="tagline">A Little Corner of Something Sweet</p>
        </div>
      </header>
      <section id="about">
        <div className="content about-content">
          <div className="about-intro">
            <p>
              At Hannah's Corner Bakery, we're all about bringing a little sweetness to everyday life.
            </p>
            <p>
              From the first bite to the last crumb, we believe baked goods have a special way of bringing people together. Whether you're picking up something for yourself, sharing a treat with friends, or bringing something sweet to a gathering, we're happy to be part of the moment.
            </p>
            <p>
              Based in the Spokane Valley community, Hannah's Corner Bakery is proud to be part of a network of local businesses bringing good food and neighborhood connections together.
            </p>
          </div>

          {sections.map((section) => (
            <article key={section.title} className="about-card">
              <h2>{section.title}</h2>
              {section.body.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </article>
          ))}

          <nav className="about-cta">
            <Link to="/" className="btn btn-primary">
              <span>Menu</span>
            </Link>
            <Link to="/contact" className="btn">
              <span>Contact</span>
            </Link>
          </nav>
        </div>
      </section>
    </div>
  );
}
