export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full p-6 text-center text-sm text-crust">
      &copy; {year} Hannah&rsquo;s Corner Bakery. All rights reserved.
    </footer>
  );
}
