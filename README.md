# PAF-IAST Website Clone

## File Structure
```
paf-iast/
├── index.html          — Main single-page website
├── contact.php         — PHP email handler (deploy on PHP server)
├── css/
│   └── style.css       — All styles (Navy/Gold theme)
├── js/
│   └── script.js       — Slider, animations, form validation
├── images/
│   └── favicon.ico     — Site favicon
└── README.md
```

## Setup
1. Deploy all files to a PHP-enabled web server
2. Update `$to` in contact.php to your email address
3. Ensure `allow_url_fopen` and `mail()` are enabled on your server

## Features
- Responsive single-page design (mobile-first)
- Animated hamburger side-menu (Events, Portals, International, Tech Park, etc.)
- Hero slider with 3 slides and swipe support
- Breadcrumb navigation bar
- Counter animations on scroll (PhD Faculty, Students, Alumni)
- Program tabs (UG / MS / PhD)
- Scroll reveal animations
- Fully validated contact form with PHP email backend
- Back-to-top button

## Color Theme
- Navy: #1a3a6b
- Gold: #c9a227
- Light bg: #f5f7fb
