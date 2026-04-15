# RudasingwaTours – Website Documentation Report

**Student:** [Your Name]  
**Module:** Front-End Development (ECOFD601 / ITLDF601)  
**Institution:** Rwanda Polytechnic – Musanze College  
**Date:** 16th April 2026  

---

## 1. Website Purpose

**RudasingwaTours** is a tourism and hospitality website designed to promote Rwanda as a premier travel destination in Africa. The website serves as a digital gateway for potential tourists, travel agencies, and enthusiasts looking to explore Rwanda's natural wonders, cultural heritage, and modern cities.

The primary goals of the website are:
- Showcase Rwanda's top tourist experiences (gorilla trekking, safaris, cultural tours)
- Provide easy navigation and information to prospective visitors
- Allow users to contact the organization and inquire about bookings
- Reflect Rwanda's brand as a clean, modern, and welcoming destination

---

## 2. Tools and Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Structure and semantic markup of all pages |
| **CSS3** | Styling, animations, responsive layout |
| **JavaScript (Vanilla)** | Interactivity and dynamic features |
| **Google Fonts** | Typography (Playfair Display + DM Sans) |
| **Font Awesome 6** | Icons throughout the interface |
| **Unsplash** | Free high-quality photography |
| **CSS Grid & Flexbox** | Page layout and responsiveness |
| **CSS Variables** | Consistent theming and dark mode |
| **IntersectionObserver API** | Scroll-triggered animations |
| **localStorage API** | Saving user's theme preference |

---

## 3. Pages Developed

The website consists of **6 pages**:

1. **Home (index.html)** – Hero slider, highlights, featured destination, testimonials, newsletter
2. **About (about.html)** – Rwanda's story, core values, historical timeline
3. **Experiences (services.html)** – 6 tourism packages with modal detail popups
4. **Gallery (gallery.html)** – Filterable photo gallery with lightbox
5. **Blog (blog.html)** – 6 travel articles and news stories
6. **Contact (contact.html)** – Validated contact form with success feedback

---

## 4. Key Interactive Features Implemented

### Feature 1: Hero Image Slider / Carousel
An automatic image slideshow on the homepage cycles through 3 full-screen background images every 5 seconds. Users can also manually navigate using clickable dot indicators. Implemented with JavaScript `setInterval` and CSS transitions.

### Feature 2: Responsive Navigation (Hamburger Menu)
On mobile and tablet screens, the navigation bar collapses and a hamburger icon appears. Clicking it toggles an animated slide-down menu. The hamburger icon itself animates into an "X" using CSS transforms.

### Feature 3: Dark / Light Mode Toggle
A moon/sun icon button in the navbar toggles between dark and light colour themes. The preference is saved in `localStorage` and persists between page visits. Implemented using CSS variables which change dynamically via a `body.dark` class.

### Feature 4: Contact Form Validation
The contact form validates all required fields (name, email, subject, message) before submission. Each field shows a specific error message if invalid. On successful submission, a green success banner appears and the form resets. Uses HTML5 `novalidate` with custom JavaScript validation logic.

### Feature 5: Gallery Filter
The gallery page includes category filter buttons (All, Wildlife, Landscape, Culture, Kigali). Clicking a button shows only matching images using `data-category` attributes. Active filter is visually highlighted.

### Feature 6: Modal Popup
Service cards open a modal popup with detailed information when "View Details" is clicked. Gallery images open a lightbox modal when clicked. The modal closes on clicking the X button or the overlay background.

### Feature 7: Real-Time Clock
A live clock in the hero section shows the current time updated every second using `setInterval` and `Date()`, labeled as "Rwanda Time".

### Feature 8: Dynamic Greeting
A banner at the top of inner pages displays a contextual greeting based on the time of day (Good Morning / Good Afternoon / Good Evening).

### Feature 9: Scroll Fade-In Animations
Page sections fade in and slide upward as they enter the viewport, using the `IntersectionObserver` API with staggered delays for a polished feel.

---

## 5. Responsive Design

The website is fully responsive across three breakpoints:

- **Desktop (>900px):** Multi-column layouts, full navigation, hero clock visible
- **Tablet (768–900px):** Two-column grids, navigation collapses, images stack
- **Mobile (<768px):** Single column, hamburger menu, hidden clock, stacked forms

CSS Grid and Flexbox are used throughout, with `clamp()` for fluid typography.

---

## 6. Challenges Faced and Solutions

| Challenge | Solution |
|---|---|
| Making the hero slider smooth without flicker | Used `opacity` transitions instead of `display` toggling for smooth cross-fades |
| Dark mode affecting all components consistently | Used CSS custom properties (variables) redefined under `body.dark` selector |
| Gallery filter hiding items without layout shift | Used `style.display = 'none/block'` on items with `columns` CSS layout, which reflows gracefully |
| Form validation with clear UX feedback | Showed individual error messages per field and cleared them on `input` event for real-time correction feedback |
| Navbar overlapping page content on scroll | Applied `padding-top` to the first section and used `position: fixed` with appropriate z-index |

---

## 7. Code Organization

```
rwanda-tourism/
├── index.html          # Home page
├── about.html          # About Rwanda
├── services.html       # Experiences & Tours
├── gallery.html        # Photo Gallery
├── blog.html           # Blog & News
├── contact.html        # Contact Form
├── style.css       # All styles (variables, layout, components, responsive)
├── main.js         # All JavaScript (slider, validation, modal, dark mode, etc.)
└── Documentation.md           # This documentation
```

All code is commented and organized by feature sections for readability.

---

*Submitted by: [RUDASINGWA Bienvenue] | Rwanda Polytechnic – Musanze College | April 2026*
