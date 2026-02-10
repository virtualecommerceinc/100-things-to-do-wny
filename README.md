# 🍽️ Eden Restaurant Picker

A data-driven, quiz-powered restaurant recommendation tool for Eden, NY and nearby Western New York. Find your perfect meal with personalized recommendations, smart filtering, and local favorites.

**Live Site:** [https://virtualecommerceinc.github.io/100-things-to-do-wny/](https://virtualecommerceinc.github.io/100-things-to-do-wny/)

---

## ✨ Features

- **🎯 Smart Quiz** — Answer 5 quick questions to get personalized top 3 recommendations
- **🔍 Powerful Filters** — Filter by cuisine, vibe, price, and location
- **⭐ Shortlist** — Save restaurants to compare later (persists in localStorage)
- **🎲 Random Pick** — Can't decide? Let fate choose from filtered results or your shortlist
- **📱 Responsive Design** — Beautiful on mobile, tablet, and desktop
- **🎨 Glassmorphism UI** — Modern design with animated backgrounds and micro-interactions

---

## 🗂️ Project Structure

```
├── index.html      # Main HTML structure
├── styles.css      # All styling (CSS variables, animations, responsive)
├── script.js       # Data + functionality (restaurants[], quiz, filters)
└── README.md       # This file
```

---

## 📝 Editing Restaurants

All restaurant data lives in `script.js` in the `restaurants[]` array. Each restaurant is an object with the following structure:

```javascript
{
  id: "unique-slug",              // Required: URL-safe unique identifier
  name: "Restaurant Name",        // Required: Display name
  categoryLabel: "🍕 Pizza",      // Required: Emoji + category text
  addressText: "123 Main St...",  // Required: Full street address
  mapsUrl: "https://maps...",     // Required: Google Maps link
  phone: "(716) 555-1234",        // Optional: Phone number (null if unverified)
  hours: "Mon-Sat 11am-9pm",      // Optional: Hours (null if unverified)
  shortWhy: "Brief description",  // Required: 1-line pitch (what makes it special)
  reviewThemes: ["Theme 1", ...], // Required: Common review themes (quotes/paraphrases)
  sources: ["Google (4.5★)", ...],// Required: Where the info came from
  cuisineTags: ["pizza", ...],    // Required: For filtering (lowercase)
  vibeTags: ["casual", ...],      // Required: For filtering (lowercase)
  priceMood: "$" | "$$" | "$$$",  // Required: Price indicator
  locationLabel: "Eden" | "Near Eden", // Required: Location grouping
  featured: true                  // Optional: true = appears in spotlight
}
```

### Adding a New Restaurant

1. Open `script.js`
2. Find the `restaurants` array (near the top)
3. Add a new object following the schema above
4. Use existing tags when possible (see tag reference below)

### Tag Reference

**Cuisine Tags:**
- `american`, `wings`, `pizza`, `italian`, `chinese`, `asian`, `seafood`
- `hot-dogs`, `burgers`, `bar-food`, `pub-food`, `subs`, `takeout`, `fast-food`
- `coffee`, `breakfast`, `diner`, `steakhouse`, `fine-dining`, `gastropub`
- `new-american`, `farm-to-table`, `bakery`, `cafe`, `beef-on-weck`, `german`
- `waterfront`, `craft-beer`

**Vibe Tags:**
- `casual`, `family-friendly`, `date-night`, `local-favorite`, `local-hangout`
- `sports-bar`, `quick-bites`, `drive-thru`, `outdoor-seating`
- `upscale`, `upscale-casual`, `special-occasion`, `scenic`, `cozy`
- `iconic`, `must-try`, `historic`, `foodie`, `late-night`, `dive-bar`
- `breakfast`, `summer-spot`, `craft-beer`, `artisan`, `entertainment`
- `groups`, `takeout`, `delivery`

---

## 🎯 Quiz Scoring Overview

The quiz uses a weighted scoring system to match restaurants to user preferences:

### How It Works

1. User answers 5 questions about mood, cuisine, budget, distance, and priorities
2. Each answer has associated tags (cuisineTags, vibeTags, priceMood, locationLabel)
3. Every restaurant is scored against the user's selections:
   - **Cuisine match:** +3 points per matching cuisine tag
   - **Vibe match:** +2 points per matching vibe tag
   - **Price match:** +2 points if in budget
   - **Location match:** +2 points if location preference met
   - **Local favorite bonus:** +1 point
   - **Iconic/must-try bonus:** +1 point
4. "Surprise me!" option adds random 0-5 points for adventure factor
5. Top 3 restaurants by score are shown with "Why this matches" bullets

### Quiz Questions

| Question | What it filters |
|----------|-----------------|
| "What's your vibe tonight?" | Vibe tags (quick, casual, date, random) |
| "What sounds good?" | Cuisine tags |
| "Budget check:" | Price range ($, $$, $$$) |
| "How far will you travel?" | Location (Eden only, nearby, anywhere) |
| "What matters most?" | Priority vibes (iconic, family, beer, views) |

### Customizing Quiz Questions

Edit the `quizQuestions` array in `script.js`. Each question has:
- `id`: Unique identifier
- `question`: Display text
- `options[]`: Array of choices, each with `value`, `label`, and `tags` object

---

## ✅ Verification Checklist

Before adding or updating a restaurant, verify:

### Required Checks
- [ ] **Name spelling** — Matches official business name
- [ ] **Address** — Accurate street address
- [ ] **Google Maps link** — Opens to correct location
- [ ] **Still in business** — Check recent Google reviews or call
- [ ] **Category accurate** — Reflects primary cuisine/type

### Optional but Recommended
- [ ] **Phone number** — Dial it to verify (or check Google/website)
- [ ] **Hours** — Check Google or call (note if seasonal)
- [ ] **Review themes** — Based on actual recent reviews
- [ ] **Price range** — Verified via menu or reviews

### Sources to Check
1. **Google Maps/Reviews** — Primary source for address, hours, phone
2. **Yelp** — Cross-reference reviews and ratings
3. **Facebook** — Many local spots update hours here
4. **Restaurant's website** — Official menu/hours if available
5. **Reddit r/Buffalo** — Local recommendations and warnings

### Red Flags
- ⚠️ No reviews in 6+ months → May be closed
- ⚠️ "Temporarily closed" on Google → Verify status
- ⚠️ Multiple "wrong hours" complaints → Hours may have changed
- ⚠️ Phone disconnected → Business may have closed

---

## 🚀 Local Development

```bash
# Clone the repository
git clone https://github.com/virtualecommerceinc/100-things-to-do-wny.git
cd 100-things-to-do-wny

# Serve locally (any of these work)
python -m http.server 8000        # Python 3
npx http-server                   # Node.js
npx live-server                   # With hot reload

# Open in browser
open http://localhost:8000
```

---

## 🎨 Design System

### CSS Variables
All colors, shadows, and spacing use CSS variables in `:root` for easy theming.

### Key Classes
- `.glass-card` — Frosted glass card with backdrop blur
- `.btn-primary/secondary/accent` — Button variants
- `.filter-pill` — Toggle filter buttons
- `.nav-pill` — Sticky nav links

### Animations
- `float-clouds` — Background cloud drift
- `hero-shimmer` — Hero gradient animation
- `pop` — Shortlist star bounce
- `shake` — Form validation feedback
- `pulse` — Random spinner text
- `winner-reveal` — Result card entrance

---

## 📱 Responsive Breakpoints

- **Desktop:** 769px+
- **Tablet:** 481px - 768px
- **Mobile:** 480px and below

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/add-restaurant`)
3. Add/edit restaurant data following the schema
4. Verify information using the checklist above
5. Test locally on mobile and desktop
6. Commit with clear message (`git commit -m "Add: Joe's Pizza to restaurants"`)
7. Push and open a Pull Request

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Credits

- Restaurant data sourced from Google Reviews, Yelp, Reddit r/Buffalo, and local knowledge
- Built with vanilla HTML, CSS, and JavaScript (no frameworks)
- Inspired by the awesome food scene in Eden and WNY

---

**Last Updated:** January 2025
