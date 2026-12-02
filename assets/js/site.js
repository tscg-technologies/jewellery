const image = (name) => `assets/images/Google_Flow_Images/${name}.webp`;
const categoryLinks = [
  ["All Jewellery", "all-jewellery.html"],
  ["Gold Jewellery", "gold-jewellery.html"],
  ["Diamond Jewellery", "diamond-jewellery.html"],
  ["Bridal Jewellery", "bridal-jewellery.html"],
  ["Temple Jewellery", "temple-jewellery.html"],
  ["Antique & Traditional", "antique-jewellery.html"],
  ["Contemporary", "contemporary-jewellery.html"]
];
const collections = [
  { title: "Gold Jewellery", key: "gold", href: "gold-jewellery.html", image: "gold-jewellery", text: "A warm expression of heritage, shaped for the way you live today.", tag: "A lasting classic" },
  { title: "Diamond Jewellery", key: "diamond", href: "diamond-jewellery.html", image: "diamond-jewellery", text: "Quiet brilliance, considered silhouettes and light-catching detail.", tag: "Modern heirlooms" },
  { title: "Bridal Jewellery", key: "bridal", href: "bridal-jewellery.html", image: "bridal-jewellery", text: "Meaningful adornment for the moments that become memories.", tag: "For your celebration" },
  { title: "Temple Jewellery", key: "temple", href: "temple-jewellery.html", image: "temple-jewellery", text: "Sculptural forms inspired by the richness of Indian artistry.", tag: "Inspired by tradition" },
  { title: "Antique Jewellery", key: "antique", href: "antique-jewellery.html", image: "antique-jewellery", text: "Old-world character, intricate surfaces and enduring warmth.", tag: "Stories in every detail" },
  { title: "Contemporary Jewellery", key: "contemporary", href: "contemporary-jewellery.html", image: "contemporary-jewellery", text: "Expressive lines and an easy sensibility for every day.", tag: "A new perspective" }
];
const designs = [
  { title: "Mehr", kind: "A floral pendant", category: "Gold Jewellery", href: "design-mehr.html", image: "featured-design-01", text: "An open floral form with a deep-green centre and a softly swaying finish. A considered accent for celebratory evenings." },
  { title: "Vanya", kind: "A sculptural ring", category: "Diamond Jewellery", href: "design-vanya.html", image: "featured-design-02", text: "A modern, fluid silhouette that draws the eye to a luminous centre. Designed to feel distinctive, never overstated." },
  { title: "Noor", kind: "A pair of classic earrings", category: "Antique Jewellery", href: "design-noor.html", image: "featured-design-03", text: "Balanced teardrop forms bring a sense of occasion to a timeless profile, finished with a subtle touch of colour." },
  { title: "Ira", kind: "An heirloom bangle", category: "Temple Jewellery", href: "design-ira.html", image: "featured-design-04", text: "A sculptural bangle with a repeating rhythm of jewel-like details—a graceful note for meaningful gatherings." }
];
const faqItems = [
  ["Can I view a design in person?", "Of course. Send us an enquiry about a design and our showroom team can help arrange a visit. This demo website does not make real appointments."],
  ["Can a design be discussed for a special occasion?", "We welcome conversations about occasion, personal style and the designs you would like to explore. Availability and any customisation would be discussed directly with the showroom."],
  ["What information should I include in an enquiry?", "A design name, the occasion you have in mind and your preferred way to be contacted are a helpful start. Please do not share sensitive personal information."],
  ["Does this website accept orders or payments?", "No. Jewellery is a fictional showroom portfolio. The enquiry form is a front-end demonstration and does not send or store your details."],
  ["Are these photographs of available pieces?", "The photographs are presented as visual references for this fictional showroom. They do not confirm design availability, materials or specifications."]
];

const page = document.body.dataset.page || "home";
const site = document.getElementById("site");
const navLink = (label, href, current) => `<a href="${href}"${current ? ' aria-current="page"' : ""}>${label}</a>`;
const header = () => `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="index.html" aria-label="Jewellery home"><span class="brand-mark" aria-hidden="true">J</span><span>Jewellery<small>THE ART OF ADORNMENT</small></span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open navigation"><span></span><span></span></button>
      <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
        ${navLink("Home", "index.html", page === "home")}
        ${navLink("Collections", "collections.html", page === "collections")}
        <div class="nav-dropdown">
          <button type="button" class="dropdown-toggle" aria-expanded="false" aria-controls="category-menu">Jewellery Categories <span aria-hidden="true">⌄</span></button>
          <div class="dropdown-menu" id="category-menu">${categoryLinks.map(([label, href]) => navLink(label, href, href === `${page}.html`)).join("")}</div>
        </div>
        ${navLink("About", "about.html", page === "about")}
        ${navLink("Contact", "contact.html", page === "contact")}
        <a class="button button-small nav-enquire" href="contact.html#enquiry">Enquire Now <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>`;
const footer = () => `
  <footer class="site-footer">
    <div class="footer-main">
      <div class="footer-brand"><a class="brand brand-light" href="index.html"><span class="brand-mark" aria-hidden="true">J</span><span>Jewellery<small>THE ART OF ADORNMENT</small></span></a><p>A fictional jewellery showroom celebrating design, craft and stories worth keeping.</p></div>
      <div><h2>Explore</h2><ul><li><a href="collections.html">Collections</a></li><li><a href="all-jewellery.html">All Jewellery</a></li><li><a href="gallery.html">Gallery</a></li><li><a href="about.html">Our Story</a></li></ul></div>
      <div><h2>Visit &amp; enquire</h2><ul><li><a href="contact.html">Contact the showroom</a></li><li><a href="faq.html">Frequently asked questions</a></li><li><a href="tel:+910000000000">+91 00000 00000</a></li><li><a href="mailto:info@jewellerydemo.example">info@jewellerydemo.example</a></li></ul></div>
      <div class="footer-address"><h2>Our showroom</h2><p>Plot 00, Demo Avenue<br>Hyderabad, Telangana, India</p><p class="demo-note">Fictional showroom details for demonstration only.</p><div class="social-links"><a href="https://www.instagram.com/" aria-label="Instagram (demo link)">Instagram ↗</a><a href="https://www.pinterest.com/" aria-label="Pinterest (demo link)">Pinterest ↗</a></div></div>
    </div>
    <div class="footer-bottom"><span>© 2026 Jewellery. A fictional showroom concept.</span><span>Designed with intention <span class="gold-text">✳</span></span></div>
  </footer>
  <a class="whatsapp-float" href="https://wa.me/910000000000?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20jewellery." aria-label="Enquire About Jewellery on WhatsApp (demo number)" target="_blank" rel="noopener noreferrer"><span class="whatsapp-tip">Enquire About Jewellery</span><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28l5.9-1.6A12.6 12.6 0 1 0 16 3.2Zm0 22.9c-2 0-3.8-.5-5.5-1.5l-.4-.2-3.5.9.9-3.4-.2-.4A10.2 10.2 0 1 1 16 26.1Zm5.6-7.7c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.8-2.1-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.7-.5-.6-.7-.6h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.3c.2.2 2.3 3.5 5.6 4.9.8.4 1.4.6 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.5Z"/></svg></a>`;
const imageElement = (asset, alt, classes = "", lazy = true) => `<img class="${classes}" src="${image(asset)}" alt="${alt}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`;
const eyebrow = (text) => `<p class="eyebrow">${text}</p>`;
const pageHero = (label, title, copy, asset, alt) => `<section class="page-hero"><div class="page-hero-copy">${eyebrow(label)}<h1>${title}</h1><p>${copy}</p></div><div class="page-hero-image">${imageElement(asset, alt, "", false)}</div></section>`;
const collectionCards = (items = collections) => `<div class="collection-grid">${items.map((item, index) => `<a class="collection-tile collection-tile-${index + 1}" href="${item.href}"><div class="tile-image">${imageElement(item.image, `${item.title} jewellery photograph`)}</div><div class="tile-copy"><span class="eyebrow">${item.tag}</span><h3>${item.title}</h3><span class="text-link">Explore collection <span aria-hidden="true">↗</span></span></div></a>`).join("")}</div>`;
const designCards = (items = designs) => `<div class="design-grid">${items.map((design, index) => `<article class="design-card design-card-${index + 1}"><a class="design-image" href="${design.href}" aria-label="Explore ${design.title}">${imageElement(design.image, `${design.title}, ${design.kind.toLowerCase()} photograph`)}</a><div class="design-copy"><p class="eyebrow">${design.category}</p><h3><a href="${design.href}">${design.title}</a></h3><p>${design.text}</p><a class="text-link" href="${design.href}">View design <span aria-hidden="true">↗</span></a></div></article>`).join("")}</div>`;
const sectionHeading = (kicker, title, text, link = "", href = "") => `<div class="section-heading">${eyebrow(kicker)}<h2>${title}</h2>${text ? `<p>${text}</p>` : ""}${link ? `<a class="text-link" href="${href}">${link} <span aria-hidden="true">↗</span></a>` : ""}</div>`;
const cta = () => `<section class="contact-cta"><div class="cta-ornament" aria-hidden="true">✳</div><div>${eyebrow("A personal introduction")}<h2>Find a design that reflects your style.</h2><p>Tell us what you are drawn to. Our showroom team will help you explore the collection.</p><div class="button-row"><a class="button button-light" href="contact.html#enquiry">Begin an enquiry <span aria-hidden="true">↗</span></a><a class="cta-phone" href="tel:+910000000000">Or call +91 00000 00000</a></div></div></section>`;
const faqSection = (limit = 4) => `<section class="faq-section content-width">${sectionHeading("A few details", "Questions, thoughtfully answered.", "A little more about the showroom and the way we can help.")}<div class="faq-list">${faqItems.slice(0, limit).map(([question, answer]) => `<details class="faq-item"><summary>${question}<span aria-hidden="true"></span></summary><p>${answer}</p></details>`).join("")}</div><a class="text-link faq-more" href="faq.html">Visit our FAQ <span aria-hidden="true">↗</span></a></section>`;
const introSplit = (className, label, title, text, asset, alt, linkText, href) => `<section class="editorial-split ${className}"><div class="editorial-image">${imageElement(asset, alt)}</div><div class="editorial-copy">${eyebrow(label)}<h2>${title}</h2><p>${text}</p>${linkText ? `<a class="text-link" href="${href}">${linkText} <span aria-hidden="true">↗</span></a>` : ""}</div></section>`;
const homePage = () => `
  <main id="main">
    <section class="home-hero">
      <div class="hero-copy"><p class="hero-overline"><span></span> An independent showroom concept</p><h1>Timeless Beauty.<br><em>Exquisite Jewellery.</em></h1><p>Thoughtful design, rooted in tradition and made for the moments that matter to you.</p><div class="button-row"><a class="button button-light" href="collections.html">Explore collections <span aria-hidden="true">↗</span></a><a class="hero-secondary-link" href="contact.html#enquiry">Enquire with us <span aria-hidden="true">↗</span></a></div><span class="hero-side-note">A considered collection<br>of enduring adornment</span></div>
      <div class="hero-visual">${imageElement("hero-jewellery", "Editorial photograph of emerald-accented jewellery", "hero-art", false)}</div>
      <span class="hero-scroll">Discover more <span aria-hidden="true">↓</span></span>
    </section>
    <section class="home-intro content-width">${eyebrow("Welcome to Jewellery")}<h2>Discover the art<br>of <em>fine jewellery.</em></h2><p>A fictional Hyderabad showroom for considered pieces and personal stories. We bring together enduring Indian craft influences and a fresh point of view, so finding a design feels as special as wearing it.</p><a class="text-link" href="about.html">Get to know us <span aria-hidden="true">↗</span></a><span class="intro-seal" aria-hidden="true">J<br><small>EST. IN STORIES</small></span></section>
    <section class="collections-section content-width">${sectionHeading("Explore by feeling", "Curated collections.", "From treasured traditions to contemporary expressions, find a world that feels like yours.", "View all collections", "collections.html")}${collectionCards()}</section>
    <section class="featured-section content-width">${sectionHeading("A closer look", "Selected designs.", "A small selection of design stories, presented through editorial photography.", "Discover all designs", "all-jewellery.html")}${designCards()}</section>
    <section class="bridal-feature"><div class="bridal-image">${imageElement("bridal-jewellery", "Editorial photograph of traditional bridal jewellery")}</div><div class="bridal-copy">${eyebrow("For the days you will always remember")}<h2>A story of your own,<br><em>beautifully adorned.</em></h2><p>Explore ceremonial silhouettes and thoughtful details inspired by the joy, colour and generous spirit of an Indian wedding.</p><a class="button button-light" href="bridal-jewellery.html">Explore bridal jewellery <span aria-hidden="true">↗</span></a></div></section>
    ${introSplit("gold-showcase", "A golden thread", "Gold, with a point of view.", "From fluid chains and expressive earrings to sculptural bangles, discover familiar forms interpreted with a little more intention.", "gold-jewellery", "Editorial photograph of a traditional gold necklace", "Explore gold jewellery", "gold-jewellery.html")}
    ${introSplit("diamond-showcase reverse", "Light, considered", "A quieter kind of brilliance.", "Explore diamond-inspired designs with balanced proportions, graceful lines and a sense of ease. Our collection stories are about design, not claims.", "diamond-jewellery", "Editorial photograph of a diamond-inspired pendant", "Explore diamond jewellery", "diamond-jewellery.html")}
    <section class="craft-section"><div class="craft-copy">${eyebrow("Made with meaning")}<h2>Craft is felt<br>in the <em>details.</em></h2><p>We imagine every design beginning with a conversation: a memory, a motif, a feeling. From the first sketch to the finishing touches, each step is an opportunity to bring that idea to life with care.</p><a class="text-link" href="about.html#craft">The thought behind the craft <span aria-hidden="true">↗</span></a><div class="craft-steps"><span><b>01</b> Inspiration</span><span><b>02</b> Design</span><span><b>03</b> Finishing</span></div></div><div class="craft-image">${imageElement("jewellery-craftsmanship", "Editorial photograph of a jeweller at work")}</div></section>
    <section class="gallery-preview content-width">${sectionHeading("Collected moments", "A visual journal.", "A few details, shapes and stories from our imagined showroom.", "Visit the gallery", "gallery.html")}<a class="gallery-preview-image" href="gallery.html">${imageElement("jewellery-gallery", "Editorial still life of curated jewellery")}</a></section>
    <section class="why-section"><div class="content-width">${sectionHeading("The Jewellery experience", "A collection made personal.", "Discover a more considered way to explore jewellery.")}<div class="why-grid"><article><span>01</span><h3>Design variety</h3><p>Explore a considered range of silhouettes, moods and points of view.</p></article><article><span>02</span><h3>Heritage &amp; modernity</h3><p>Find familiar craft influences alongside fresh, contemporary forms.</p></article><article><span>03</span><h3>Made for moments</h3><p>Browse by celebration, occasion or simply what feels like you.</p></article><article><span>04</span><h3>Here to help</h3><p>Ask a question or arrange a showroom visit with a personal enquiry.</p></article></div></div></section>
    <section class="testimonial-section content-width">${sectionHeading("Kind words, imagined", "Stories that stay with us.")}<div class="testimonial-grid"><figure><span class="quote-mark">“</span><blockquote>The best part was taking time to discover something that felt completely my own.</blockquote><figcaption>— A fictional showroom guest</figcaption></figure><figure><span class="quote-mark">“</span><blockquote>Every detail felt considered. It made choosing for a special day feel effortless.</blockquote><figcaption>— A fictional bride-to-be</figcaption></figure></div><p class="demo-note">Fictional demonstration testimonials.</p></section>
    ${cta()}
    ${faqSection()}
  </main>`;

const categoryInfo = {
  gold: ["A lasting classic", "Gold jewellery, thoughtfully reimagined.", "Explore expressive necklaces, easy-to-wear chains, distinctive earrings and bangles with a familiar warmth and an individual point of view.", "gold-jewellery", "gold-jewellery.html"],
  diamond: ["Light, considered", "A quieter kind of brilliance.", "Discover diamond-inspired forms from delicate pendants to considered rings and earrings. Each collection story is focused on design and personal style.", "diamond-jewellery", "diamond-jewellery.html"],
  bridal: ["For your celebration", "Adorn the moments that become memories.", "A considered edit for the many moods of a wedding: heirloom-inspired forms, celebratory detail and a feeling that is unmistakably your own.", "bridal-jewellery", "bridal-jewellery.html"],
  temple: ["Inspired by tradition", "Sculptural stories, rooted in heritage.", "Discover temple-inspired silhouettes shaped by the richness of Indian art and ornament, brought together for celebrations and treasured occasions.", "temple-jewellery", "temple-jewellery.html"],
  antique: ["Stories in every detail", "The poetry of antique & traditional design.", "Intricate motifs, warm tones and a sense of history make this collection an ode to the beauty of adornment passed from one story to another.", "antique-jewellery", "antique-jewellery.html"],
  contemporary: ["A new perspective", "Modern lines. A personal signature.", "Explore clean silhouettes and sculptural details for those who like a little unexpectedness in the everyday and the extraordinary.", "contemporary-jewellery", "contemporary-jewellery.html"]
};
const categoryPage = (key) => {
  const [label, title, copy, art, href] = categoryInfo[key];
  const matches = designs.filter((design) => design.category.toLowerCase().includes(key === "antique" ? "antique" : key));
  const related = matches.length ? matches : designs.slice(0, 2);
  return `<main id="main">${pageHero(label, title, copy, art, `Editorial photograph featuring ${key} jewellery`)}<section class="category-note content-width"><p>Images are presented as editorial references for this fictional portfolio; material details and availability are not represented.</p><a class="text-link" href="contact.html#enquiry">Ask us about this collection <span aria-hidden="true">↗</span></a></section><section class="featured-section content-width">${sectionHeading("A few to begin", "A closer look.", "Selected design stories from across the Jewellery collection.")}${designCards(related)}</section>${introSplit("category-story", "The collection", "An invitation to explore.", `Take your time with the details, discover the stories that speak to you and get in touch if you would like to learn more about ${key === "antique" ? "antique and traditional" : key} jewellery.`, art, `Editorial photograph featuring ${key} jewellery`, "Enquire about this collection", "contact.html#enquiry")}<section class="related-collections content-width">${sectionHeading("Continue exploring", "More to discover.")}${collectionCards(collections.filter((item) => item.key !== key).slice(0, 3))}</section>${cta()}</main>`;
};
const collectionPage = () => `<main id="main">${pageHero("A world of adornment", "Collections for every kind of story.", "Explore a considered edit of jewellery categories, each with its own character, craft inspiration and occasion.", "jewellery-about", "Editorial photograph of an heirloom necklace")}<section class="collections-section content-width">${sectionHeading("Find your point of view", "Explore the collections.", "Move between enduring favourites, ceremonial designs and fresh expressions.")}${collectionCards()}</section><section class="collection-callout content-width">${eyebrow("Start anywhere")}<h2>All jewellery, one considered edit.</h2><p>Explore all our design stories in one place, then follow the details that catch your eye.</p><a class="text-link" href="all-jewellery.html">Explore all jewellery <span aria-hidden="true">↗</span></a></section>${cta()}</main>`;
const allPage = () => `<main id="main">${pageHero("The full edit", "All jewellery. All yours to explore.", "A curated overview of our imagined design stories, brought together for a little discovery and inspiration.", "jewellery-gallery", "Editorial still life of curated jewellery")}<section class="featured-section content-width">${sectionHeading("Selected with intention", "Design stories.", "Editorial photography paired with fictional design descriptions. For enquiries, get in touch with the showroom.")}${designCards()}<div class="all-category-links">${categoryLinks.slice(1).map(([label, href]) => `<a class="text-link" href="${href}">${label} <span aria-hidden="true">↗</span></a>`).join("")}</div></section>${cta()}</main>`;
const aboutPage = () => `<main id="main">${pageHero("Our point of view", "Jewellery is personal. It always has been.", "A fictional showroom shaped around the belief that what we choose to wear can carry memory, meaning and a little piece of ourselves.", "jewellery-about", "Editorial photograph of an heirloom necklace")}<section class="about-manifesto content-width"><p class="eyebrow">A note from our imagined studio</p><p class="manifesto">We believe the most beautiful designs are the ones that <em>feel like you.</em></p><p>Jewellery is a language we make our own. Sometimes it speaks of where we come from; sometimes it marks a beginning. Our imaginary showroom brings together Indian design influences and considered forms to help everyone discover a piece that feels personal.</p></section>${introSplit("about-story", "A thoughtful collection", "Rooted in tradition. Open to what is next.", "Our collection stories look to Indian craft, ceremonial adornment and the quiet beauty of everyday forms. We pair those inspirations with a modern sensibility and a warm, personal approach to discovering design.", "antique-jewellery", "Editorial photograph of antique-inspired jewellery", "Explore our collections", "collections.html")}<section id="craft" class="craft-section"><div class="craft-copy">${eyebrow("The imagined making process")}<h2>Every detail starts<br>with <em>a story.</em></h2><p>We begin with a thought, a pattern or a memory. Sketches turn that inspiration into a silhouette; considered finishing brings the idea to a close. It is an original design narrative for this showroom concept, created to celebrate the craft behind adornment.</p><div class="craft-steps"><span><b>01</b> Inspiration</span><span><b>02</b> Design</span><span><b>03</b> Finishing</span></div></div><div class="craft-image">${imageElement("jewellery-craftsmanship", "Editorial photograph of a jeweller at work")}</div></section><section class="values-section content-width"><div><span>01</span><h3>Personal by nature</h3><p>Space to discover, ask questions and trust your own instinct.</p></div><div><span>02</span><h3>Many points of view</h3><p>Traditional and contemporary influences, brought together with care.</p></div><div><span>03</span><h3>Stories first</h3><p>A collection presented for inspiration—not as a shopping catalogue.</p></div></section>${cta()}</main>`;

const galleryImages = [
  { title: "A pendant in emerald", category: "Gold", image: "hero-jewellery" },
  { title: "An heirloom necklace", category: "Gold", image: "jewellery-about" },
  { title: "A study in light", category: "Diamond", image: "diamond-jewellery" },
  { title: "For the celebration", category: "Bridal", image: "bridal-jewellery" },
  { title: "Inspired by temple forms", category: "Traditional", image: "temple-jewellery" },
  { title: "The beauty of patina", category: "Traditional", image: "antique-jewellery" },
  { title: "A modern silhouette", category: "Contemporary", image: "contemporary-jewellery" },
  { title: "The art of making", category: "Craft", image: "jewellery-craftsmanship" },
  { title: "A collected still life", category: "Craft", image: "jewellery-gallery" }
];
const galleryPage = () => `<main id="main">${pageHero("A visual journal", "A closer look at the details.", "A curated set of jewellery photographs, arranged as a visual journal. Select a theme to explore, or open any image for a closer look.", "jewellery-gallery", "Editorial still life of curated jewellery")}<section class="gallery-section content-width"><div class="gallery-toolbar"><div class="gallery-filters" role="group" aria-label="Filter gallery by category">${["All", "Gold", "Diamond", "Bridal", "Traditional", "Contemporary", "Craft"].map((filter, index) => `<button type="button" class="filter-button${index === 0 ? " active" : ""}" data-filter="${filter}" aria-pressed="${index === 0}">${filter}</button>`).join("")}</div><p class="gallery-count" aria-live="polite">9 images</p></div><div class="gallery-grid">${galleryImages.map((item, index) => `<button class="gallery-item gallery-item-${index + 1}" type="button" data-category="${item.category}" data-index="${index}" aria-label="View ${item.title}"><span class="gallery-item-image">${imageElement(item.image, item.title)}</span><span class="gallery-item-caption"><span>${item.title}</span><small>${item.category}</small></span></button>`).join("")}</div></section><dialog class="lightbox" aria-label="Image gallery"><button class="lightbox-close" type="button" aria-label="Close image viewer">×</button><button class="lightbox-control lightbox-prev" type="button" aria-label="Previous image">←</button><figure><img class="lightbox-image" src="${image(galleryImages[0].image)}" alt="${galleryImages[0].title}"><figcaption class="lightbox-caption"></figcaption></figure><button class="lightbox-control lightbox-next" type="button" aria-label="Next image">→</button></dialog>${cta()}</main>`;

const designPage = (key) => {
  const index = { "design-mehr": 0, "design-vanya": 1, "design-noor": 2, "design-ira": 3 }[key];
  const design = designs[index];
  const related = collections.find((item) => design.category.toLowerCase().includes(item.key));
  return `<main id="main">${pageHero(design.category, design.title, design.text, design.image, `Editorial photograph featuring ${design.title}, ${design.kind.toLowerCase()}`)}<section class="design-detail content-width"><div class="detail-copy">${eyebrow("Selected design · " + design.category)}<h2>${design.title}</h2><p class="detail-lead">${design.kind}</p><p>${design.text}</p><p>This design story is fictional and the photograph is for editorial presentation. No material, certification or availability claims are made.</p><h3>A design for meaningful occasions</h3><p>Consider it for a celebration, an evening gathering or any moment you would like to make your own. The best way to learn more is to speak with our showroom team.</p><a class="button" href="contact.html?design=${encodeURIComponent(design.title)}#enquiry">Enquire about this design <span aria-hidden="true">↗</span></a></div><div class="detail-aside"><div class="detail-support-image">${imageElement(design.image, `${design.title}, detail photograph`)}</div><p class="image-caption">A closer view of the design</p><a class="text-link" href="${related ? related.href : "collections.html"}">Discover the ${design.category} collection <span aria-hidden="true">↗</span></a></div></section><section class="related-collections content-width">${sectionHeading("Keep exploring", "More selected designs.")}${designCards(designs.filter((item) => item.title !== design.title).slice(0, 3))}</section>${cta()}</main>`;
};
const enquiryForm = () => `<form class="enquiry-form" id="enquiry" novalidate><div class="form-intro">${eyebrow("A personal conversation")}<h2>Tell us what you have in mind.</h2><p>Share a few details and we will show a demo confirmation. This form does not send or save your information.</p></div><div class="form-grid"><label>Full name <span aria-hidden="true">*</span><input name="name" autocomplete="name" required minlength="2" placeholder="Your name"></label><label>Email address <span aria-hidden="true">*</span><input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label><label>Phone number <span aria-hidden="true">*</span><input name="phone" type="tel" autocomplete="tel" required title="Enter a phone number using 7 to 15 digits, spaces, or + ( ) -" placeholder="+91 00000 00000"></label><label>Jewellery category <span aria-hidden="true">*</span><select name="category" required><option value="">Choose a collection</option>${categoryLinks.map(([label]) => `<option>${label}</option>`).join("")}</select></label><label>Design interested in<input name="design" class="design-field" placeholder="A design name, if you have one"></label><label>Preferred contact method <span aria-hidden="true">*</span><select name="contactMethod" required><option value="">Choose a method</option><option>Email</option><option>Phone</option><option>WhatsApp (demo)</option></select></label><label class="form-message">Message <span aria-hidden="true">*</span><textarea name="message" rows="5" required minlength="10" placeholder="Tell us what you would like to explore."></textarea></label></div><div class="form-submit-row"><button class="button" type="submit">Preview enquiry <span aria-hidden="true">↗</span></button><p class="form-required">* Required fields</p></div><p class="form-feedback" role="status" aria-live="polite"></p><p class="demo-note">Frontend demo only. No real enquiry will be sent or stored.</p></form>`;
const contactPage = () => `<main id="main">${pageHero("We would love to hear from you", "Begin with a conversation.", "Whether you have a design in mind or would like a little help exploring, our imagined showroom is here to make the introduction easy.", "jewellery-about", "Editorial photograph of an heirloom necklace")}<section class="contact-layout content-width"><div class="contact-info">${eyebrow("The Jewellery showroom")}<h2>Consider this<br>your invitation.</h2><p>Send us a note, call the demo number or plan a visit to our fictional showroom in Hyderabad.</p><div class="contact-detail"><span>Call us</span><a href="tel:+910000000000">+91 00000 00000</a></div><div class="contact-detail"><span>Email</span><a href="mailto:info@jewellerydemo.example">info@jewellerydemo.example</a></div><div class="contact-detail"><span>Find us</span><p>Plot 00, Demo Avenue<br>Hyderabad, Telangana, India</p></div><div class="contact-detail"><span>Showroom visits</span><p>Please use the enquiry form to request a visit. All contact details on this site are fictional.</p></div><span class="contact-stamp">A warm<br>welcome</span></div>${enquiryForm()}</section>${faqSection(3)}</main>`;
const faqPage = () => `<main id="main">${pageHero("Good to know", "Frequently asked questions.", "A few helpful details about exploring Jewellery, our fictional showroom, and how the enquiry experience works.", "jewellery-gallery", "Editorial still life of curated jewellery")}<section class="faq-page content-width"><div class="faq-page-intro">${eyebrow("Here to help")}<h2>Before we begin.</h2><p>Have another question? Send us a note and we will be glad to help—in this demo, your message stays on your screen.</p><a class="text-link" href="contact.html#enquiry">Get in touch <span aria-hidden="true">↗</span></a></div><div class="faq-list">${faqItems.map(([question, answer]) => `<details class="faq-item"><summary>${question}<span aria-hidden="true"></span></summary><p>${answer}</p></details>`).join("")}</div></section>${cta()}</main>`;

const renderers = {
  home: homePage,
  about: aboutPage,
  collections: collectionPage,
  all: allPage,
  gold: () => categoryPage("gold"),
  diamond: () => categoryPage("diamond"),
  bridal: () => categoryPage("bridal"),
  temple: () => categoryPage("temple"),
  antique: () => categoryPage("antique"),
  contemporary: () => categoryPage("contemporary"),
  gallery: galleryPage,
  "design-mehr": () => designPage("design-mehr"),
  "design-vanya": () => designPage("design-vanya"),
  "design-noor": () => designPage("design-noor"),
  "design-ira": () => designPage("design-ira"),
  contact: contactPage,
  faq: faqPage
};
site.innerHTML = `${header()}${(renderers[page] || homePage)()}${footer()}`;

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
});
const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdown = document.querySelector(".nav-dropdown");
dropdownToggle.addEventListener("click", () => {
  const open = dropdownToggle.getAttribute("aria-expanded") !== "true";
  dropdownToggle.setAttribute("aria-expanded", String(open));
  dropdown.classList.toggle("is-open", open);
});
document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) {
    dropdown.classList.remove("is-open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    dropdown.classList.remove("is-open");
    dropdownToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  }
});

const gallery = document.querySelector(".gallery-section");
if (gallery) {
  const galleryItems = [...gallery.querySelectorAll(".gallery-item")];
  const filters = [...gallery.querySelectorAll(".filter-button")];
  const count = gallery.querySelector(".gallery-count");
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  let visibleItems = galleryItems;
  let currentIndex = 0;
  const shownItems = () => galleryItems.filter((item) => !item.hidden);
  const openImage = (index) => {
    visibleItems = shownItems();
    currentIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentIndex];
    const data = galleryImages[Number(item.dataset.index)];
    lightboxImage.src = image(data.image);
    lightboxImage.alt = data.title;
    lightboxCaption.textContent = `${data.title} · ${data.category}`;
    if (!lightbox.open) lightbox.showModal();
  };
  filters.forEach((button) => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((candidate) => {
      const active = candidate === button;
      candidate.classList.toggle("active", active);
      candidate.setAttribute("aria-pressed", String(active));
    });
    galleryItems.forEach((item) => { item.hidden = filter !== "All" && item.dataset.category !== filter; });
    count.textContent = `${shownItems().length} ${shownItems().length === 1 ? "image" : "images"}`;
  }));
  galleryItems.forEach((item) => item.addEventListener("click", () => openImage(shownItems().indexOf(item))));
  document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  document.querySelector(".lightbox-prev").addEventListener("click", () => openImage(currentIndex - 1));
  document.querySelector(".lightbox-next").addEventListener("click", () => openImage(currentIndex + 1));
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") lightbox.close();
    if (event.key === "ArrowLeft") { event.preventDefault(); openImage(currentIndex - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); openImage(currentIndex + 1); }
  });
}

const enquiry = document.querySelector(".enquiry-form");
if (enquiry) {
  const params = new URLSearchParams(location.search);
  const designInput = enquiry.querySelector(".design-field");
  const phoneInput = enquiry.elements.phone;
  const validatePhone = () => {
    const value = phoneInput.value.trim();
    const digits = value.replace(/\D/g, "");
    const valid = /^[+0-9 ()-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
    phoneInput.setCustomValidity(value && !valid ? "Enter a phone number using 7 to 15 digits, spaces, or + ( ) -." : "");
  };
  if (params.has("design")) designInput.value = params.get("design");
  phoneInput.addEventListener("input", validatePhone);
  phoneInput.addEventListener("blur", validatePhone);
  enquiry.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = enquiry.querySelector(".form-feedback");
    validatePhone();
    if (!enquiry.reportValidity()) {
      feedback.textContent = "Please check the highlighted fields and try again.";
      return;
    }
    feedback.textContent = `Thank you, ${enquiry.elements.name.value.trim()}. Your enquiry preview is ready. This demo has not sent or stored your information.`;
    enquiry.reset();
    designInput.value = params.get("design") || "";
  });
}
