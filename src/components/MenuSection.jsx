import { useEffect, useState } from "react";

const PHOTO_DIR = "/img/products/";

// Item `img` paths are relative to PHOTO_DIR; items without one aren't clickable.
const categories = [
  {
    name: "Cookies",
    note: "$3 each · 3-pack $8 · $30 dozen",
    img: "Cookies/CoconutChocolateChipCookie.avif",
    items: [
      { name: "Vanilla Chip", img: "Cookies/VanillaChipCookie.avif" },
      { name: "Coconut Chocolate Chip", img: "Cookies/CoconutChocolateChipCookie.avif" },
      { name: "M&M", img: "Cookies/M&MCookie.avif" },
      { name: "Cranberry Orange Oatmeal", img: "Cookies/CranberryOrangeOatmealCookie.avif" },
      { name: "Chocolate Peppermint Dipped", img: "Cookies/ChocolateDippedPeppermintCookie.avif", seasonal: true },
    ],
  },
  {
    name: "Pies",
    note: "$8 mini · $24 full",
    img: "Pies/ApplePies.avif",
    items: [
      { name: "Pumpkin" },
      { name: "Dutch Apple", img: "Pies/ApplePie.avif" },
      { name: "Cherry" },
      { name: "Coconut Cream", img: "Pies/CoconutCreamPie.avif" },
    ],
  },
  {
    name: "Iced Rolls",
    note: "$6 each · 6-pack $30",
    img: "Iced Rolls/CinnamonRoll6-pack.avif",
    items: [
      { name: "Cinnamon", img: "Iced Rolls/CinnamonRoll6-pack.avif" },
      { name: "Apple Cinnamon", img: "Iced Rolls/AppleCinnamonRoll.avif" },
      { name: "Cranberry Orange", img: "Iced Rolls/CranberryOrangeRolls.avif", seasonal: true },
    ],
  },
  {
    name: "Bagels",
    note: "2-pack $6 · 4-pack $10",
    img: "Bagels/JalapenoBagel2-pack.avif",
    items: [
      { name: "Plain" },
      { name: "Cheese", img: "Bagels/CheeseBagel2-pack.avif" },
      { name: "Jalapeno Cheese", img: "Bagels/JalapenoBagel.avif" },
      { name: "Cranberry Orange", seasonal: true },
    ],
  },
  {
    name: "Muffins",
    note: "$4 single · 4-pack $12",
    img: "Muffins/BlueberryLemonMuffins.avif",
    items: [
      { name: "Blueberry Lemon", img: "Muffins/BlueberryLemonMuffin.avif" },
      { name: "Double Chocolate" },
      { name: "Caramel Apple", img: "Muffins/CaramelAppleMuffin.avif", seasonal: true },
      { name: "Cranberry Orange", seasonal: true },
    ],
  },
  {
    name: "Bread Loaves",
    img: "Breads/RosemaryParmesanBread.avif",
    items: [
      { name: "Original", img: "Breads/OriginalBread.avif", price: "$8" },
      { name: "Whole Wheat and Honey", price: "$8" },
      { name: "Rosemary Parmesan", img: "Breads/RosemaryParmesanBread.avif", price: "$10" },
      { name: "Cinnamon Raisin", img: "Breads/CinnamonRaisinBread.avif", price: "$10" },
      { name: "Sundried Tomato", img: "Breads/SundriedTomatoBread.avif", price: "$10" },
      { name: "Sage and Onion", price: "$10", seasonal: true },
    ],
  },
  {
    name: "Savory Rolls",
    note: "$5 each",
    img: "Savory Rolls/MushroomSpinachRolls.avif",
    items: [
      { name: "Mushroom Spinach", img: "Savory Rolls/MushroomSpinachRolls.avif" },
      { name: "Carrot Broccoli" },
      { name: "Cheese and Onion", img: "Savory Rolls/CheeseandOnionRolls_MushroomSpinachRolls.avif" },
    ],
  },
  {
    name: "Other Desserts",
    img: "PumpkinRolls.avif",
    items: [{ name: "Pumpkin Roll", img: "PumpkinRolls.avif", price: "Slice $5 · Log $45" }],
  },
];

const photoUrl = (path) => encodeURI(PHOTO_DIR + path);

export default function MenuSection() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="menu">
      <div className="content text-center md:px-8 lg:px-12">
        <h2 className="text-2xl font-bold mb-4">
          <span className="menu-flourish">〜</span>

          Menu
          <span className="menu-flourish">〜</span>

        </h2>
        <div className="menu-list-container bg-tile max-w-4xl lg:max-w-6xl mx-auto">
          <ul id="menu_list" className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {categories.map((category) => (
              <li key={category.name} className="menu-item">
                <div className="menu-card">
                  <img className="menu-item-img" src={photoUrl(category.img)} alt={category.name} loading="lazy" />
                  <h3>{category.name}</h3>
                  {category.note && <p className="menu-card-note">{category.note}</p>}
                  <ul className="menu-card-items">
                    {category.items.map((item) => (
                      <li key={item.name}>
                        <span>
                          {item.img ? (
                            <button
                              type="button"
                              className="menu-card-photo-btn"
                              onClick={() => setSelected(item)}
                              aria-haspopup="dialog"
                            >
                              {item.name}
                            </button>
                          ) : (
                            item.name
                          )}
                          {item.seasonal && <em className="menu-card-seasonal"> (seasonal)</em>}
                        </span>
                        {item.price && <span className="menu-card-price">{item.price}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {selected && (
        <div
          className="menu-photo-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={() => setSelected(null)}
        >
          <figure className="menu-photo-figure" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="menu-photo-close"
              onClick={() => setSelected(null)}
              aria-label="Close photo"
            >
              ×
            </button>
            <img src={photoUrl(selected.img)} alt={selected.name} />
            <figcaption>{selected.name}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
