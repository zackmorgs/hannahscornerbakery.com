import MenuSection from "../components/MenuSection";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <header id="home_hero" className="hero p-4 md:py-12 text-center" >
        <div id="home_hero_circle" className="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto">
          <img id="home_hero_img" src="/img/hannah.avif" alt="Hannah" />
        </div>
        <h1 id="business_title" className="mt-6 text-[2.75rem] leading-[3rem] md:text-6xl md:leading-tight lg:text-7xl">Hannah's Corner Bakery</h1>
        <hr className="rule-sm" />
        <p id="location" className="mt-2 mb-4  flex items-center justify-center items-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="1.25rem" width="1.25rem" fill="#3e8399"><path d="M13.41,11.41Q14,10.83 14,10q0-0.83-0.59-1.41T12,8T10.59,8.59T10,10t0.59,1.41T12,12t1.41-0.59ZM12,19.35q3.05-2.8 4.53-5.09Q18,11.98 18,10.2q0-2.73-1.74-4.46Q14.53,4 12,4T7.74,5.74Q6,7.47 6,10.2q0,1.78 1.48,4.06T12,19.35ZM12,22q-4.02-3.43-6.01-6.36T4,10.2Q4,6.45 6.41,4.22T12,2t5.59,2.22T20,10.2q0,2.5-1.99,5.44Q16.03,18.58 12,22Zm0-12Z" /></svg> Spokane, WA.
        </p>
        <nav id="hero_btns" className="mt-4 mb-4 flex-wrap">
          <a
            href="#menu"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <svg className="mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="1 1 18 18" height="1.5rem" width="1.5rem" fill="currentColor"><path d="M5.5,18q-0.69,0-1.09-0.41T4,16.5v-2H3.25V13H4V10.75H3.25V9.25H4V7H3.25V5.5H4v-2Q4,2.81 4.41,2.41T5.5,2h9q0.69,0 1.09,0.41T16,3.5v13q0,0.69-0.41,1.09T14.5,18h-9Zm0-1.5h9V3.5h-9v2H6.25V7H5.5V9.25H6.25v1.5H5.5V13H6.25v1.5H5.5v2Zm0,0v-2V13V10.75V9.25V7V5.5v-2v13ZM8.12,14H9.25V10.67q0.5-0.13 0.8-0.52t0.3-0.92V6H9.6V8.99H9.04V6H8.29V9H7.75V6H7V9.23q0,0.52 0.31,0.92t0.8,0.52V14Zm4.13,0h1.13V6q-0.88,0-1.5,0.62T11.25,8.13v2.63h1V14Z" /></svg>
            <span>
              Menu
            </span>
          </a>
          <Link to="/contact" className="btn">
            <svg  className="mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="1 1 18 18" height="1.5rem" width="1.5rem" fill="currentColor"><path d="M11,10h6V6H11v4Zm3-0.85l-2.25-1.5V6.75L14,8.25l2.25-1.5v0.9L14,9.15ZM1.5,17q-0.62,0-1.06-0.44T0,15.5V4.5Q0,3.88 0.44,3.44T1.5,3h17q0.62,0 1.06,0.44T20,4.5v11q0,0.62-0.44,1.06T18.5,17H1.5Zm10.85-1.5H18.5V4.5H1.5v11Q2.58,14.33 4,13.67T6.99,13t2.94,0.68t2.42,1.82ZM8.77,11.27Q9.5,10.54 9.5,9.5T8.77,7.73T7,7T5.23,7.73T4.5,9.5t0.73,1.77T7,12t1.77-0.73ZM3.85,15.5h6.23Q9.4,15.04 8.61,14.77T6.99,14.5T5.33,14.74T3.85,15.5Zm2.44-5.29Q6,9.92 6,9.5T6.29,8.79T7,8.5T7.71,8.79T8,9.5T7.71,10.21T7,10.5T6.29,10.21ZM10,10Z" /></svg>
            <span>Contact</span>
          </Link>
        </nav>
        <ul id="hero_social" className="mt-4 flex items-center justify-center gap-4">
          <li>
            <a
              href="https://www.facebook.com/profile.php?id=61582075775110"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hannah's Corner Bakery on Facebook"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="2rem" width="2rem" fill="#3e8399" aria-hidden="true"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z" /></svg>
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/hannahscornerbakery/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hannah's Corner Bakery on Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="2rem" width="2rem" fill="#3e8399" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" /></svg>
            </a>
          </li>
        </ul>
      </header>
      <MenuSection />
    </div>
  );
}
