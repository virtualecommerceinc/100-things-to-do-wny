/**
 * Eden Restaurant Picker - script.js
 * Data-driven restaurant recommendations for Eden, NY and nearby WNY
 */

// ============= RESTAURANT DATA =============
// To add/edit restaurants: modify this array
// Each restaurant needs: id (unique slug), name, categoryLabel, etc.

const restaurants = [
  {
    id: "rayzors-dawg-house",
    name: "Rayzor's Dawg House",
    categoryLabel: "🌭 Hot Dogs & American",
    addressText: "2292 Legion Dr, Eden, NY 14057",
    mapsUrl: "https://maps.google.com/?q=Rayzor's+Dawg+House+Eden+NY",
    phone: "(716) 992-9028",
    hours: "Wed-Sun 11am-7pm (seasonal)",
    shortWhy: "Legendary loaded dogs, creative toppings, true local gem",
    reviewThemes: ["Best hot dogs in WNY", "Huge portions", "Fun atmosphere", "Worth the wait"],
    sources: ["Google Reviews (4.8★)", "Reddit r/Buffalo", "Local word of mouth"],
    cuisineTags: ["hot-dogs", "american", "quick-bites"],
    vibeTags: ["casual", "family-friendly", "local-favorite", "outdoor-seating"],
    priceMood: "$",
    locationLabel: "Eden",
    featured: true
  },
  {
    id: "eden-ale-house",
    name: "Eden Ale House",
    categoryLabel: "🍺 Pub & American",
    addressText: "2951 East Church St, Eden, NY 14057",
    mapsUrl: "https://maps.google.com/?q=Eden+Ale+House+Eden+NY",
    phone: "(716) 992-4840",
    hours: "Mon-Sat 11am-10pm, Sun 12pm-8pm",
    shortWhy: "Great craft beer selection, solid pub fare, local gathering spot",
    reviewThemes: ["Good wings", "Nice beer selection", "Friendly staff", "Sports bar vibe"],
    sources: ["Google Reviews (4.3★)", "Facebook"],
    cuisineTags: ["american", "pub-food", "wings"],
    vibeTags: ["casual", "sports-bar", "local-hangout", "craft-beer"],
    priceMood: "$$",
    locationLabel: "Eden"
  },
  {
    id: "mammas-pizza",
    name: "Mamma's Pizzeria",
    categoryLabel: "🍕 Pizza & Italian",
    addressText: "8272 N Main St, Eden, NY 14057",
    mapsUrl: "https://maps.google.com/?q=Mamma's+Pizzeria+Eden+NY",
    phone: "(716) 992-3060",
    hours: "Mon-Sat 11am-9pm, Sun 12pm-8pm",
    shortWhy: "Classic NY-style pizza, generous portions, local staple",
    reviewThemes: ["Great pizza", "Fast delivery", "Generous toppings", "Family owned"],
    sources: ["Google Reviews (4.4★)", "Yelp"],
    cuisineTags: ["pizza", "italian", "subs"],
    vibeTags: ["casual", "family-friendly", "takeout", "delivery"],
    priceMood: "$",
    locationLabel: "Eden"
  },
  {
    id: "new-eden-chinese",
    name: "New Eden Chinese Restaurant",
    categoryLabel: "🥡 Chinese",
    addressText: "8264 N Main St, Eden, NY 14057",
    mapsUrl: "https://maps.google.com/?q=New+Eden+Chinese+Restaurant+Eden+NY",
    phone: "(716) 992-2328",
    hours: "Mon-Thu 11am-9pm, Fri-Sat 11am-10pm, Sun 12pm-9pm",
    shortWhy: "Reliable Chinese takeout, big portions, affordable",
    reviewThemes: ["Good portions", "Fast service", "Affordable", "Consistent quality"],
    sources: ["Google Reviews (4.0★)"],
    cuisineTags: ["chinese", "asian", "takeout"],
    vibeTags: ["casual", "takeout", "delivery", "family-friendly"],
    priceMood: "$",
    locationLabel: "Eden"
  },
  {
    id: "byrncliff-resort",
    name: "Byrncliff Resort Restaurant",
    categoryLabel: "🍽️ American Fine Dining",
    addressText: "881 Eckhardt Rd, Varysburg, NY 14167",
    mapsUrl: "https://maps.google.com/?q=Byrncliff+Resort+Varysburg+NY",
    phone: "(585) 535-7300",
    hours: "Seasonal - call ahead",
    shortWhy: "Scenic resort dining, golf course views, special occasion spot",
    reviewThemes: ["Beautiful views", "Good steaks", "Nice for occasions", "Peaceful setting"],
    sources: ["Google Reviews (4.2★)", "TripAdvisor"],
    cuisineTags: ["american", "steakhouse", "fine-dining"],
    vibeTags: ["upscale", "date-night", "scenic", "special-occasion"],
    priceMood: "$$$",
    locationLabel: "Near Eden"
  },
  {
    id: "hideaway-grill",
    name: "The Hideaway Bar & Grill",
    categoryLabel: "🍔 American Grill",
    addressText: "1720 Eden Evans Center Rd, Eden, NY 14057",
    mapsUrl: "https://maps.google.com/?q=The+Hideaway+Bar+Grill+Eden+NY",
    phone: "(716) 992-0111",
    hours: "Daily 11am-10pm",
    shortWhy: "Classic American comfort food, good burgers, friendly bar",
    reviewThemes: ["Great burgers", "Good fish fry", "Friendly staff", "Local feel"],
    sources: ["Google Reviews (4.3★)", "Facebook"],
    cuisineTags: ["american", "burgers", "bar-food"],
    vibeTags: ["casual", "local-hangout", "sports-bar", "family-friendly"],
    priceMood: "$$",
    locationLabel: "Eden"
  },
  {
    id: "tim-hortons-eden",
    name: "Tim Hortons",
    categoryLabel: "☕ Coffee & Breakfast",
    addressText: "8098 Erie Rd, Eden, NY 14057",
    mapsUrl: "https://maps.google.com/?q=Tim+Hortons+Eden+NY",
    phone: "(716) 992-2262",
    hours: "Daily 5am-10pm",
    shortWhy: "Quick coffee and breakfast, reliable chain favorite",
    reviewThemes: ["Fast service", "Good coffee", "Consistent", "Drive-thru"],
    sources: ["Google Reviews (3.8★)"],
    cuisineTags: ["coffee", "breakfast", "fast-food"],
    vibeTags: ["quick-bites", "drive-thru", "casual", "breakfast"],
    priceMood: "$",
    locationLabel: "Eden"
  },
  {
    id: "mcdonalds-eden",
    name: "McDonald's",
    categoryLabel: "🍟 Fast Food",
    addressText: "8096 Erie Rd, Eden, NY 14057",
    mapsUrl: "https://maps.google.com/?q=McDonalds+Eden+NY",
    phone: "(716) 992-4556",
    hours: "Daily 6am-11pm",
    shortWhy: "Reliable fast food, late night option, kid-friendly",
    reviewThemes: ["Consistent", "Fast", "Good for kids", "Late night"],
    sources: ["Google Reviews (3.5★)"],
    cuisineTags: ["fast-food", "burgers", "american"],
    vibeTags: ["quick-bites", "drive-thru", "family-friendly", "late-night"],
    priceMood: "$",
    locationLabel: "Eden"
  },
  {
    id: "abbey-lanes",
    name: "Abbey Lanes",
    categoryLabel: "🎳 Bowling & Bar Food",
    addressText: "7630 S Abbott Rd, Orchard Park, NY 14127",
    mapsUrl: "https://maps.google.com/?q=Abbey+Lanes+Orchard+Park+NY",
    phone: "(716) 649-4160",
    hours: "Mon-Thu 4pm-11pm, Fri-Sat 12pm-12am, Sun 12pm-9pm",
    shortWhy: "Fun bowling alley with decent bar food, family entertainment",
    reviewThemes: ["Fun atmosphere", "Good pizza", "Family night out", "Bowling leagues"],
    sources: ["Google Reviews (4.1★)"],
    cuisineTags: ["bar-food", "pizza", "american"],
    vibeTags: ["family-friendly", "entertainment", "casual", "groups"],
    priceMood: "$$",
    locationLabel: "Near Eden"
  },
  {
    id: "duffs-orchard-park",
    name: "Duff's Famous Wings",
    categoryLabel: "🍗 Buffalo Wings",
    addressText: "3090 Orchard Park Rd, Orchard Park, NY 14127",
    mapsUrl: "https://maps.google.com/?q=Duffs+Famous+Wings+Orchard+Park+NY",
    phone: "(716) 662-3837",
    hours: "Daily 11am-10pm",
    shortWhy: "THE Buffalo wing destination, crispy & spicy legend",
    reviewThemes: ["Best wings anywhere", "Medium is hot", "Worth the hype", "Must visit"],
    sources: ["Google Reviews (4.5★)", "Travel Channel", "Food Network"],
    cuisineTags: ["wings", "american", "bar-food"],
    vibeTags: ["casual", "local-favorite", "iconic", "must-try"],
    priceMood: "$$",
    locationLabel: "Near Eden"
  },
  {
    id: "charlies-boat-yard",
    name: "Charlie's Boat Yard",
    categoryLabel: "🦞 Seafood & American",
    addressText: "3989 Lakeshore Rd, Hamburg, NY 14075",
    mapsUrl: "https://maps.google.com/?q=Charlies+Boat+Yard+Hamburg+NY",
    phone: "(716) 627-4212",
    hours: "Daily 11:30am-9pm (seasonal)",
    shortWhy: "Lakeside seafood, amazing views, summer vibes",
    reviewThemes: ["Great lake views", "Fresh seafood", "Summer spot", "Patio dining"],
    sources: ["Google Reviews (4.2★)", "Buffalo Eats"],
    cuisineTags: ["seafood", "american", "waterfront"],
    vibeTags: ["scenic", "outdoor-seating", "date-night", "summer-spot"],
    priceMood: "$$$",
    locationLabel: "Near Eden"
  },
  {
    id: "golden-grain-hamburg",
    name: "Golden Grain Family Restaurant",
    categoryLabel: "🥞 Diner & Breakfast",
    addressText: "4095 McKinley Pkwy, Hamburg, NY 14075",
    mapsUrl: "https://maps.google.com/?q=Golden+Grain+Family+Restaurant+Hamburg+NY",
    phone: "(716) 649-3430",
    hours: "Daily 6am-3pm",
    shortWhy: "Classic diner breakfast, huge portions, local favorite",
    reviewThemes: ["Huge portions", "Great breakfast", "Old school diner", "Affordable"],
    sources: ["Google Reviews (4.4★)", "Yelp"],
    cuisineTags: ["breakfast", "diner", "american"],
    vibeTags: ["family-friendly", "casual", "local-favorite", "breakfast"],
    priceMood: "$",
    locationLabel: "Near Eden"
  },
  {
    id: "moor-pat",
    name: "Moor Pat",
    categoryLabel: "🍺 Craft Beer & Gastropub",
    addressText: "78 Main St, East Aurora, NY 14052",
    mapsUrl: "https://maps.google.com/?q=Moor+Pat+East+Aurora+NY",
    phone: "(716) 655-4838",
    hours: "Tue-Thu 4pm-10pm, Fri-Sat 12pm-11pm, Sun 12pm-8pm",
    shortWhy: "Amazing craft beer selection, upscale pub food, cozy vibe",
    reviewThemes: ["Beer heaven", "Great food", "Cozy atmosphere", "Knowledgeable staff"],
    sources: ["Google Reviews (4.7★)", "Untappd", "Buffalo News"],
    cuisineTags: ["gastropub", "american", "craft-beer"],
    vibeTags: ["craft-beer", "date-night", "upscale-casual", "foodie"],
    priceMood: "$$",
    locationLabel: "Near Eden"
  },
  {
    id: "bar-bill-tavern",
    name: "Bar-Bill Tavern",
    categoryLabel: "🍗 Wings & American",
    addressText: "185 Main St, East Aurora, NY 14052",
    mapsUrl: "https://maps.google.com/?q=Bar-Bill+Tavern+East+Aurora+NY",
    phone: "(716) 652-7959",
    hours: "Mon-Sat 11am-10pm, Sun 12pm-8pm",
    shortWhy: "Legendary wings rival Duff's, amazing beef on weck",
    reviewThemes: ["Best wings debate", "Great beef on weck", "Cash only", "Worth the wait"],
    sources: ["Google Reviews (4.6★)", "Thrillist", "Reddit r/Buffalo"],
    cuisineTags: ["wings", "american", "beef-on-weck"],
    vibeTags: ["local-favorite", "iconic", "casual", "must-try"],
    priceMood: "$$",
    locationLabel: "Near Eden"
  },
  {
    id: "taste-bistro",
    name: "Taste",
    categoryLabel: "🍷 New American",
    addressText: "634 Main St, East Aurora, NY 14052",
    mapsUrl: "https://maps.google.com/?q=Taste+Restaurant+East+Aurora+NY",
    phone: "(716) 655-2526",
    hours: "Tue-Sat 5pm-9pm",
    shortWhy: "Farm-to-table fine dining, creative seasonal menu",
    reviewThemes: ["Excellent food", "Creative menu", "Nice atmosphere", "Special occasion"],
    sources: ["Google Reviews (4.6★)", "OpenTable", "Buffalo Spree"],
    cuisineTags: ["new-american", "farm-to-table", "fine-dining"],
    vibeTags: ["upscale", "date-night", "special-occasion", "foodie"],
    priceMood: "$$$",
    locationLabel: "Near Eden"
  },
  {
    id: "elm-street-bakery",
    name: "Elm Street Bakery",
    categoryLabel: "🥐 Bakery & Cafe",
    addressText: "72 Elm St, East Aurora, NY 14052",
    mapsUrl: "https://maps.google.com/?q=Elm+Street+Bakery+East+Aurora+NY",
    phone: "(716) 652-4720",
    hours: "Tue-Sat 7am-4pm, Sun 8am-2pm",
    shortWhy: "Artisan breads, amazing pastries, cozy cafe",
    reviewThemes: ["Best bread", "Great coffee", "Charming spot", "Try the croissants"],
    sources: ["Google Reviews (4.7★)", "Buffalo News", "Yelp"],
    cuisineTags: ["bakery", "cafe", "breakfast"],
    vibeTags: ["cozy", "artisan", "breakfast", "local-favorite"],
    priceMood: "$$",
    locationLabel: "Near Eden"
  },
  {
    id: "schwabl-s",
    name: "Schwab's",
    categoryLabel: "🥩 Beef on Weck",
    addressText: "789 Center Rd, West Seneca, NY 14224",
    mapsUrl: "https://maps.google.com/?q=Schwabls+West+Seneca+NY",
    phone: "(716) 674-9821",
    hours: "Mon-Sat 11am-8pm",
    shortWhy: "THE beef on weck institution since 1837, historic gem",
    reviewThemes: ["Best beef on weck", "Historic", "Classic atmosphere", "Must visit"],
    sources: ["Google Reviews (4.5★)", "Bon Appétit", "Food Network"],
    cuisineTags: ["beef-on-weck", "american", "german"],
    vibeTags: ["iconic", "historic", "must-try", "local-favorite"],
    priceMood: "$$",
    locationLabel: "Near Eden"
  },
  {
    id: "curly-s-grill",
    name: "Curly's Bar & Grill",
    categoryLabel: "🍔 Sports Bar & American",
    addressText: "647 Ridge Rd, Lackawanna, NY 14218",
    mapsUrl: "https://maps.google.com/?q=Curlys+Bar+Grill+Lackawanna+NY",
    phone: "(716) 824-9716",
    hours: "Daily 11am-2am",
    shortWhy: "Legendary bar burgers, Bills fan HQ, late night spot",
    reviewThemes: ["Amazing burgers", "Bills bar", "Dive bar charm", "Late night"],
    sources: ["Google Reviews (4.5★)", "Daily Beast", "Reddit"],
    cuisineTags: ["burgers", "american", "bar-food"],
    vibeTags: ["dive-bar", "sports-bar", "late-night", "local-favorite"],
    priceMood: "$",
    locationLabel: "Near Eden"
  }
];

// ============= QUIZ QUESTIONS =============
const quizQuestions = [
  {
    id: "mood",
    question: "What's your vibe tonight?",
    options: [
      { value: "quick", label: "🏃 Quick bite, in and out", tags: { vibeTags: ["quick-bites", "casual", "drive-thru"] } },
      { value: "casual", label: "😎 Casual & relaxed", tags: { vibeTags: ["casual", "family-friendly", "local-hangout"] } },
      { value: "date", label: "💝 Date night / special", tags: { vibeTags: ["date-night", "upscale", "special-occasion"] } },
      { value: "adventure", label: "🎲 Surprise me!", tags: { random: true } }
    ]
  },
  {
    id: "cuisine",
    question: "What sounds good?",
    options: [
      { value: "american", label: "🍔 American comfort", tags: { cuisineTags: ["american", "burgers", "bar-food"] } },
      { value: "wings", label: "🍗 Wings (it's Buffalo!)", tags: { cuisineTags: ["wings"] } },
      { value: "pizza", label: "🍕 Pizza / Italian", tags: { cuisineTags: ["pizza", "italian"] } },
      { value: "other", label: "🌎 Something different", tags: { cuisineTags: ["chinese", "asian", "seafood", "gastropub"] } },
      { value: "any", label: "🤷 Don't care, hungry!", tags: {} }
    ]
  },
  {
    id: "price",
    question: "Budget check:",
    options: [
      { value: "cheap", label: "💵 Keep it cheap ($)", tags: { priceMood: ["$"] } },
      { value: "moderate", label: "💵💵 Moderate ($$)", tags: { priceMood: ["$", "$$"] } },
      { value: "splurge", label: "💵💵💵 Treat yourself ($$$)", tags: { priceMood: ["$$", "$$$"] } },
      { value: "any", label: "💳 Money's no object", tags: {} }
    ]
  },
  {
    id: "distance",
    question: "How far will you travel?",
    options: [
      { value: "eden-only", label: "🏠 Eden only", tags: { locationLabel: ["Eden"] } },
      { value: "nearby", label: "🚗 Nearby is fine (~15 min)", tags: { locationLabel: ["Eden", "Near Eden"] } },
      { value: "anywhere", label: "🛣️ I'll drive for great food", tags: {} }
    ]
  },
  {
    id: "priority",
    question: "What matters most?",
    options: [
      { value: "iconic", label: "🏆 Iconic / must-try spot", tags: { vibeTags: ["iconic", "must-try", "local-favorite"] } },
      { value: "family", label: "👨‍👩‍👧‍👦 Family-friendly", tags: { vibeTags: ["family-friendly"] } },
      { value: "beer", label: "🍺 Good drinks/beer", tags: { vibeTags: ["craft-beer", "sports-bar"], cuisineTags: ["craft-beer"] } },
      { value: "views", label: "🌅 Views / atmosphere", tags: { vibeTags: ["scenic", "outdoor-seating", "cozy"] } },
      { value: "whatever", label: "🍽️ Just feed me", tags: {} }
    ]
  }
];

// ============= STATE =============
let currentFilters = {
  cuisineTags: [],
  vibeTags: [],
  priceMood: [],
  locationLabel: [],
  search: ""
};
let shortlist = JSON.parse(localStorage.getItem("edenShortlist") || "[]");
let quizStep = 0;
let quizAnswers = {};
let currentSort = "recommended";

// ============= DOM READY =============
document.addEventListener("DOMContentLoaded", () => {
  renderFilters();
  renderRestaurants();
  renderShortlist();
  renderSpotlight();
  setupEventListeners();
  updateShortlistCount();
});

// ============= RENDER FILTERS =============
function renderFilters() {
  const container = document.getElementById("filters-container");
  
  // Extract unique values
  const cuisines = [...new Set(restaurants.flatMap(r => r.cuisineTags))].sort();
  const vibes = [...new Set(restaurants.flatMap(r => r.vibeTags))].sort();
  const prices = ["$", "$$", "$$$"];
  const locations = [...new Set(restaurants.map(r => r.locationLabel))].sort();

  const cuisineLabels = {
    "american": "🍔 American",
    "wings": "🍗 Wings",
    "pizza": "🍕 Pizza",
    "italian": "🍕 Italian",
    "chinese": "🥡 Chinese",
    "asian": "🥢 Asian",
    "seafood": "🦞 Seafood",
    "hot-dogs": "🌭 Hot Dogs",
    "burgers": "🍔 Burgers",
    "bar-food": "🍟 Bar Food",
    "pub-food": "🍺 Pub Food",
    "subs": "🥪 Subs",
    "takeout": "📦 Takeout",
    "fast-food": "🚗 Fast Food",
    "coffee": "☕ Coffee",
    "breakfast": "🥞 Breakfast",
    "diner": "🍳 Diner",
    "steakhouse": "🥩 Steakhouse",
    "fine-dining": "✨ Fine Dining",
    "gastropub": "🍽️ Gastropub",
    "new-american": "🌿 New American",
    "farm-to-table": "🌾 Farm to Table",
    "bakery": "🥐 Bakery",
    "cafe": "☕ Cafe",
    "beef-on-weck": "🥩 Beef on Weck",
    "german": "🍺 German",
    "waterfront": "🌊 Waterfront",
    "craft-beer": "🍺 Craft Beer"
  };

  const vibeLabels = {
    "casual": "😎 Casual",
    "family-friendly": "👨‍👩‍👧 Family",
    "date-night": "💝 Date Night",
    "local-favorite": "❤️ Local Fave",
    "local-hangout": "🏠 Local Hangout",
    "sports-bar": "🏈 Sports Bar",
    "quick-bites": "🏃 Quick Bites",
    "drive-thru": "🚗 Drive-Thru",
    "outdoor-seating": "🌳 Outdoor",
    "upscale": "✨ Upscale",
    "upscale-casual": "🍷 Upscale Casual",
    "special-occasion": "🎉 Special Occasion",
    "scenic": "🌅 Scenic",
    "cozy": "🛋️ Cozy",
    "iconic": "🏆 Iconic",
    "must-try": "⭐ Must Try",
    "historic": "🏛️ Historic",
    "foodie": "👨‍🍳 Foodie",
    "late-night": "🌙 Late Night",
    "dive-bar": "🍺 Dive Bar",
    "breakfast": "☀️ Breakfast",
    "summer-spot": "☀️ Summer Spot",
    "craft-beer": "🍺 Craft Beer",
    "artisan": "🎨 Artisan",
    "entertainment": "🎳 Entertainment",
    "groups": "👥 Groups",
    "takeout": "📦 Takeout",
    "delivery": "🚚 Delivery"
  };

  container.innerHTML = `
    <div class="filter-group">
      <label class="filter-label">🔍 Search</label>
      <input type="text" id="search-input" class="search-input" placeholder="Search restaurants...">
    </div>
    <div class="filter-group">
      <label class="filter-label">🍽️ Cuisine</label>
      <div class="filter-pills" data-filter="cuisineTags">
        ${cuisines.map(c => `
          <button type="button" class="filter-pill" data-value="${c}">
            ${cuisineLabels[c] || c}
          </button>
        `).join("")}
      </div>
    </div>
    <div class="filter-group">
      <label class="filter-label">✨ Vibe</label>
      <div class="filter-pills" data-filter="vibeTags">
        ${vibes.slice(0, 12).map(v => `
          <button type="button" class="filter-pill" data-value="${v}">
            ${vibeLabels[v] || v}
          </button>
        `).join("")}
      </div>
    </div>
    <div class="filter-group">
      <label class="filter-label">💵 Price</label>
      <div class="filter-pills" data-filter="priceMood">
        ${prices.map(p => `
          <button type="button" class="filter-pill" data-value="${p}">${p}</button>
        `).join("")}
      </div>
    </div>
    <div class="filter-group">
      <label class="filter-label">📍 Location</label>
      <div class="filter-pills" data-filter="locationLabel">
        ${locations.map(l => `
          <button type="button" class="filter-pill" data-value="${l}">${l === "Eden" ? "🏠 Eden" : "🚗 Near Eden"}</button>
        `).join("")}
      </div>
    </div>
  `;
}

// ============= APPLY FILTERS & SORT =============
function applyFiltersAndSort() {
  let filtered = [...restaurants];

  // Search filter
  if (currentFilters.search) {
    const search = currentFilters.search.toLowerCase();
    filtered = filtered.filter(r => 
      r.name.toLowerCase().includes(search) ||
      r.categoryLabel.toLowerCase().includes(search) ||
      r.shortWhy.toLowerCase().includes(search) ||
      r.cuisineTags.some(t => t.includes(search)) ||
      r.vibeTags.some(t => t.includes(search))
    );
  }

  // Cuisine filter (OR within group)
  if (currentFilters.cuisineTags.length > 0) {
    filtered = filtered.filter(r => 
      r.cuisineTags.some(t => currentFilters.cuisineTags.includes(t))
    );
  }

  // Vibe filter (OR within group)
  if (currentFilters.vibeTags.length > 0) {
    filtered = filtered.filter(r => 
      r.vibeTags.some(t => currentFilters.vibeTags.includes(t))
    );
  }

  // Price filter (OR within group)
  if (currentFilters.priceMood.length > 0) {
    filtered = filtered.filter(r => 
      currentFilters.priceMood.includes(r.priceMood)
    );
  }

  // Location filter (OR within group)
  if (currentFilters.locationLabel.length > 0) {
    filtered = filtered.filter(r => 
      currentFilters.locationLabel.includes(r.locationLabel)
    );
  }

  // Sort
  switch (currentSort) {
    case "name":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "cuisine":
      filtered.sort((a, b) => a.categoryLabel.localeCompare(b.categoryLabel));
      break;
    case "location":
      filtered.sort((a, b) => {
        if (a.locationLabel === "Eden" && b.locationLabel !== "Eden") return -1;
        if (a.locationLabel !== "Eden" && b.locationLabel === "Eden") return 1;
        return a.name.localeCompare(b.name);
      });
      break;
    case "recommended":
    default:
      // Featured first, then local favorites, then alphabetical
      filtered.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        const aFav = a.vibeTags.includes("local-favorite") || a.vibeTags.includes("iconic");
        const bFav = b.vibeTags.includes("local-favorite") || b.vibeTags.includes("iconic");
        if (aFav && !bFav) return -1;
        if (!aFav && bFav) return 1;
        return a.name.localeCompare(b.name);
      });
  }

  return filtered;
}

// ============= RENDER RESTAURANTS =============
function renderRestaurants() {
  const grid = document.getElementById("restaurant-grid");
  const countEl = document.getElementById("results-count");
  const filtered = applyFiltersAndSort();

  countEl.textContent = `Showing ${filtered.length} of ${restaurants.length} restaurants`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <p>😕 No restaurants match your filters.</p>
        <button type="button" class="btn btn-secondary" onclick="clearAllFilters()">Clear Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(r => renderRestaurantCard(r)).join("");
}

function renderRestaurantCard(r, showWhy = false, whyBullets = []) {
  const isShortlisted = shortlist.includes(r.id);
  
  return `
    <article class="restaurant-card glass-card" data-id="${r.id}">
      <div class="card-header">
        <h3 class="card-title">${r.name}</h3>
        <button type="button" class="shortlist-btn ${isShortlisted ? "active" : ""}" 
                data-id="${r.id}" aria-label="${isShortlisted ? "Remove from" : "Add to"} shortlist">
          ${isShortlisted ? "⭐" : "☆"}
        </button>
      </div>
      <div class="card-category">${r.categoryLabel}</div>
      <p class="card-why">${r.shortWhy}</p>
      ${showWhy && whyBullets.length > 0 ? `
        <ul class="card-why-list">
          ${whyBullets.map(b => `<li>✓ ${b}</li>`).join("")}
        </ul>
      ` : ""}
      <div class="card-meta">
        <span class="meta-price">${r.priceMood}</span>
        <span class="meta-location">${r.locationLabel === "Eden" ? "📍 Eden" : "🚗 " + r.locationLabel}</span>
      </div>
      <div class="card-tags">
        ${r.vibeTags.slice(0, 3).map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
      <div class="card-details">
        <p class="detail-address">
          <a href="${r.mapsUrl}" target="_blank" rel="noopener">📍 ${r.addressText}</a>
        </p>
        ${r.phone ? `<p class="detail-phone"><a href="tel:${r.phone}">📞 ${r.phone}</a></p>` : ""}
        ${r.hours ? `<p class="detail-hours">🕐 ${r.hours}</p>` : ""}
      </div>
      <div class="card-sources">
        <small>Sources: ${r.sources.join(", ")}</small>
      </div>
      <div class="card-actions">
        <a href="${r.mapsUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
          🗺️ Directions
        </a>
        ${r.phone ? `<a href="tel:${r.phone}" class="btn btn-secondary btn-sm">📞 Call</a>` : ""}
      </div>
    </article>
  `;
}

// ============= SPOTLIGHT (FEATURED) =============
function renderSpotlight() {
  const card = document.getElementById("spotlight-card");
  const featured = restaurants.find(r => r.featured);
  
  if (!featured) {
    document.getElementById("spotlight-section").style.display = "none";
    return;
  }

  card.innerHTML = `
    <div class="spotlight-content">
      <h3>${featured.name}</h3>
      <div class="spotlight-category">${featured.categoryLabel}</div>
      <p class="spotlight-why">"${featured.shortWhy}"</p>
      <div class="spotlight-themes">
        ${featured.reviewThemes.map(t => `<span class="theme-pill">"${t}"</span>`).join("")}
      </div>
      <div class="spotlight-meta">
        <span>${featured.priceMood}</span>
        <span>📍 ${featured.locationLabel}</span>
        <span>🕐 ${featured.hours}</span>
      </div>
      <div class="spotlight-actions">
        <a href="${featured.mapsUrl}" target="_blank" rel="noopener" class="btn btn-primary">
          🗺️ Get Directions
        </a>
        <a href="tel:${featured.phone}" class="btn btn-secondary">📞 ${featured.phone}</a>
      </div>
    </div>
  `;
}

// ============= SHORTLIST =============
function toggleShortlist(id) {
  const idx = shortlist.indexOf(id);
  if (idx > -1) {
    shortlist.splice(idx, 1);
  } else {
    shortlist.push(id);
  }
  localStorage.setItem("edenShortlist", JSON.stringify(shortlist));
  updateShortlistCount();
  renderShortlist();
  renderRestaurants();
}

function updateShortlistCount() {
  document.querySelectorAll(".shortlist-count").forEach(el => {
    el.textContent = shortlist.length;
  });
}

function renderShortlist() {
  const grid = document.getElementById("shortlist-grid");
  const empty = document.getElementById("shortlist-empty");
  const actions = document.getElementById("shortlist-actions");

  if (shortlist.length === 0) {
    empty.style.display = "block";
    grid.innerHTML = "";
    actions.style.display = "none";
    return;
  }

  empty.style.display = "none";
  actions.style.display = "flex";

  const items = shortlist.map(id => restaurants.find(r => r.id === id)).filter(Boolean);
  grid.innerHTML = items.map(r => `
    <div class="shortlist-item glass-card" data-id="${r.id}">
      <div class="shortlist-item-header">
        <strong>${r.name}</strong>
        <button type="button" class="remove-shortlist-btn" data-id="${r.id}" aria-label="Remove">×</button>
      </div>
      <small>${r.categoryLabel}</small>
    </div>
  `).join("");
}

function clearShortlist() {
  shortlist = [];
  localStorage.setItem("edenShortlist", JSON.stringify(shortlist));
  updateShortlistCount();
  renderShortlist();
  renderRestaurants();
}

// ============= QUIZ LOGIC =============
function openQuizModal() {
  quizStep = 0;
  quizAnswers = {};
  document.getElementById("quiz-modal").setAttribute("aria-hidden", "false");
  document.getElementById("quiz-modal").classList.add("open");
  renderQuizStep();
}

function closeQuizModal() {
  document.getElementById("quiz-modal").setAttribute("aria-hidden", "true");
  document.getElementById("quiz-modal").classList.remove("open");
}

function renderQuizStep() {
  const body = document.getElementById("quiz-body");
  const progressFill = document.getElementById("quiz-progress-fill");
  const progressText = document.getElementById("quiz-progress-text");
  const backBtn = document.getElementById("quiz-back-btn");
  const nextBtn = document.getElementById("quiz-next-btn");

  const q = quizQuestions[quizStep];
  const progress = ((quizStep + 1) / quizQuestions.length) * 100;

  progressFill.style.width = `${progress}%`;
  progressText.textContent = `Question ${quizStep + 1} of ${quizQuestions.length}`;
  backBtn.disabled = quizStep === 0;
  nextBtn.textContent = quizStep === quizQuestions.length - 1 ? "Get Results! 🎉" : "Next →";

  const selectedValue = quizAnswers[q.id] || null;

  body.innerHTML = `
    <h3 class="quiz-question">${q.question}</h3>
    <div class="quiz-options">
      ${q.options.map(opt => `
        <button type="button" class="quiz-option ${selectedValue === opt.value ? "selected" : ""}" 
                data-question="${q.id}" data-value="${opt.value}">
          ${opt.label}
        </button>
      `).join("")}
    </div>
  `;
}

function selectQuizOption(questionId, value) {
  quizAnswers[questionId] = value;
  renderQuizStep();
}

function nextQuizStep() {
  const q = quizQuestions[quizStep];
  if (!quizAnswers[q.id]) {
    // Highlight that selection is needed
    document.querySelectorAll(".quiz-option").forEach(btn => {
      btn.classList.add("shake");
      setTimeout(() => btn.classList.remove("shake"), 500);
    });
    return;
  }

  if (quizStep < quizQuestions.length - 1) {
    quizStep++;
    renderQuizStep();
  } else {
    // Calculate and show results
    calculateQuizResults();
  }
}

function prevQuizStep() {
  if (quizStep > 0) {
    quizStep--;
    renderQuizStep();
  }
}

function calculateQuizResults() {
  closeQuizModal();

  // Score each restaurant based on quiz answers
  const scores = restaurants.map(r => {
    let score = 0;
    let reasons = [];

    quizQuestions.forEach(q => {
      const answer = quizAnswers[q.id];
      if (!answer) return;

      const opt = q.options.find(o => o.value === answer);
      if (!opt || !opt.tags) return;

      // Random tag = give everyone equal chance
      if (opt.tags.random) {
        score += Math.random() * 5;
        reasons.push("Adventure pick!");
        return;
      }

      // Check cuisine tags
      if (opt.tags.cuisineTags) {
        const matches = r.cuisineTags.filter(t => opt.tags.cuisineTags.includes(t));
        if (matches.length > 0) {
          score += matches.length * 3;
          reasons.push(`Matches ${matches[0]} cuisine`);
        }
      }

      // Check vibe tags
      if (opt.tags.vibeTags) {
        const matches = r.vibeTags.filter(t => opt.tags.vibeTags.includes(t));
        if (matches.length > 0) {
          score += matches.length * 2;
          reasons.push(`${matches[0]} vibe`);
        }
      }

      // Check price
      if (opt.tags.priceMood) {
        if (opt.tags.priceMood.includes(r.priceMood)) {
          score += 2;
          reasons.push(`In your budget (${r.priceMood})`);
        }
      }

      // Check location
      if (opt.tags.locationLabel) {
        if (opt.tags.locationLabel.includes(r.locationLabel)) {
          score += 2;
          reasons.push(`${r.locationLabel} location`);
        }
      }
    });

    // Bonus for local favorites and iconic spots
    if (r.vibeTags.includes("local-favorite")) {
      score += 1;
      reasons.push("Local favorite");
    }
    if (r.vibeTags.includes("iconic") || r.vibeTags.includes("must-try")) {
      score += 1;
      reasons.push("Iconic spot");
    }

    return { restaurant: r, score, reasons: [...new Set(reasons)] };
  });

  // Sort by score and get top 3
  scores.sort((a, b) => b.score - a.score);
  const top3 = scores.slice(0, 3);

  showQuizResults(top3);
}

function showQuizResults(results) {
  const modal = document.getElementById("results-modal");
  const body = document.getElementById("results-body");

  modal.setAttribute("aria-hidden", "false");
  modal.classList.add("open");

  body.innerHTML = `
    <div class="results-grid">
      ${results.map((item, idx) => `
        <div class="result-card glass-card rank-${idx + 1}">
          <div class="result-rank">${idx === 0 ? "🥇" : idx === 1 ? "🥈" : "🥉"} #${idx + 1}</div>
          <h3>${item.restaurant.name}</h3>
          <div class="result-category">${item.restaurant.categoryLabel}</div>
          <p class="result-why">${item.restaurant.shortWhy}</p>
          <div class="result-reasons">
            <strong>Why this matches:</strong>
            <ul>
              ${item.reasons.slice(0, 4).map(r => `<li>✓ ${r}</li>`).join("")}
            </ul>
          </div>
          <div class="result-meta">
            <span>${item.restaurant.priceMood}</span>
            <span>📍 ${item.restaurant.locationLabel}</span>
          </div>
          <div class="result-actions">
            <a href="${item.restaurant.mapsUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
              🗺️ Directions
            </a>
            ${item.restaurant.phone ? `<a href="tel:${item.restaurant.phone}" class="btn btn-secondary btn-sm">📞 Call</a>` : ""}
            <button type="button" class="btn btn-accent btn-sm shortlist-result-btn" data-id="${item.restaurant.id}">
              ${shortlist.includes(item.restaurant.id) ? "⭐ Saved" : "☆ Save"}
            </button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function closeResultsModal() {
  document.getElementById("results-modal").setAttribute("aria-hidden", "true");
  document.getElementById("results-modal").classList.remove("open");
}

// ============= RANDOM PICK =============
function openRandomModal(fromShortlist = false) {
  const modal = document.getElementById("random-modal");
  const pool = fromShortlist 
    ? shortlist.map(id => restaurants.find(r => r.id === id)).filter(Boolean)
    : applyFiltersAndSort();

  if (pool.length === 0) {
    alert("No restaurants to pick from! Try adjusting your filters.");
    return;
  }

  modal.setAttribute("aria-hidden", "false");
  modal.classList.add("open");
  modal.dataset.fromShortlist = fromShortlist;

  runRandomAnimation(pool);
}

function runRandomAnimation(pool) {
  const spinner = document.getElementById("random-spinner");
  const result = document.getElementById("random-result");
  const namesEl = document.getElementById("spinner-names");

  spinner.style.display = "block";
  result.style.display = "none";

  let count = 0;
  const maxSpins = 20;
  const interval = setInterval(() => {
    const randomIdx = Math.floor(Math.random() * pool.length);
    namesEl.textContent = pool[randomIdx].name;
    count++;

    if (count >= maxSpins) {
      clearInterval(interval);
      // Final pick
      const winner = pool[Math.floor(Math.random() * pool.length)];
      setTimeout(() => {
        spinner.style.display = "none";
        result.style.display = "block";
        result.innerHTML = `
          <div class="random-winner glass-card">
            <div class="winner-emoji">🎉</div>
            <h3>${winner.name}</h3>
            <div class="winner-category">${winner.categoryLabel}</div>
            <p>${winner.shortWhy}</p>
            <div class="winner-meta">
              <span>${winner.priceMood}</span>
              <span>📍 ${winner.locationLabel}</span>
            </div>
            <div class="winner-actions">
              <a href="${winner.mapsUrl}" target="_blank" rel="noopener" class="btn btn-primary">
                🗺️ Let's Go!
              </a>
              ${winner.phone ? `<a href="tel:${winner.phone}" class="btn btn-secondary">📞 Call First</a>` : ""}
            </div>
          </div>
        `;
      }, 300);
    }
  }, 100);
}

function closeRandomModal() {
  document.getElementById("random-modal").setAttribute("aria-hidden", "true");
  document.getElementById("random-modal").classList.remove("open");
}

function spinAgain() {
  const fromShortlist = document.getElementById("random-modal").dataset.fromShortlist === "true";
  const pool = fromShortlist 
    ? shortlist.map(id => restaurants.find(r => r.id === id)).filter(Boolean)
    : applyFiltersAndSort();
  runRandomAnimation(pool);
}

// ============= CLEAR FILTERS =============
function clearAllFilters() {
  currentFilters = {
    cuisineTags: [],
    vibeTags: [],
    priceMood: [],
    locationLabel: [],
    search: ""
  };
  
  // Clear UI
  document.querySelectorAll(".filter-pill.active").forEach(btn => btn.classList.remove("active"));
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = "";
  
  updateActiveFiltersDisplay();
  renderRestaurants();
}

function updateActiveFiltersDisplay() {
  const container = document.getElementById("active-filters");
  const allFilters = [
    ...currentFilters.cuisineTags.map(t => ({ type: "cuisineTags", value: t })),
    ...currentFilters.vibeTags.map(t => ({ type: "vibeTags", value: t })),
    ...currentFilters.priceMood.map(t => ({ type: "priceMood", value: t })),
    ...currentFilters.locationLabel.map(t => ({ type: "locationLabel", value: t }))
  ];

  if (allFilters.length === 0) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = `
    <span class="active-filters-label">Active:</span>
    ${allFilters.map(f => `
      <span class="active-filter-tag" data-type="${f.type}" data-value="${f.value}">
        ${f.value} <button type="button" class="remove-filter-btn" aria-label="Remove filter">×</button>
      </span>
    `).join("")}
  `;
}

// ============= EVENT LISTENERS =============
function setupEventListeners() {
  // Hero buttons
  document.getElementById("start-quiz-btn").addEventListener("click", openQuizModal);
  document.getElementById("browse-list-btn").addEventListener("click", () => {
    document.getElementById("restaurant-list").scrollIntoView({ behavior: "smooth" });
  });

  // Quiz section button
  document.getElementById("open-quiz-btn").addEventListener("click", openQuizModal);

  // Quiz modal
  document.getElementById("quiz-modal-close").addEventListener("click", closeQuizModal);
  document.getElementById("quiz-back-btn").addEventListener("click", prevQuizStep);
  document.getElementById("quiz-next-btn").addEventListener("click", nextQuizStep);

  // Quiz option selection
  document.getElementById("quiz-body").addEventListener("click", (e) => {
    const btn = e.target.closest(".quiz-option");
    if (btn) {
      selectQuizOption(btn.dataset.question, btn.dataset.value);
    }
  });

  // Results modal
  document.getElementById("results-modal-close").addEventListener("click", closeResultsModal);
  document.getElementById("retake-quiz-btn").addEventListener("click", () => {
    closeResultsModal();
    openQuizModal();
  });
  document.getElementById("view-all-btn").addEventListener("click", () => {
    closeResultsModal();
    document.getElementById("restaurant-list").scrollIntoView({ behavior: "smooth" });
  });

  // Results shortlist buttons
  document.getElementById("results-body").addEventListener("click", (e) => {
    const btn = e.target.closest(".shortlist-result-btn");
    if (btn) {
      toggleShortlist(btn.dataset.id);
      btn.textContent = shortlist.includes(btn.dataset.id) ? "⭐ Saved" : "☆ Save";
    }
  });

  // Random modal
  document.getElementById("random-modal-close").addEventListener("click", closeRandomModal);
  document.getElementById("close-random-btn").addEventListener("click", closeRandomModal);
  document.getElementById("spin-again-btn").addEventListener("click", spinAgain);
  document.getElementById("random-pick-btn").addEventListener("click", () => openRandomModal(false));
  document.getElementById("random-shortlist-btn").addEventListener("click", () => openRandomModal(true));

  // Filters
  document.getElementById("filters-container").addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;

    const filterGroup = pill.parentElement.dataset.filter;
    const value = pill.dataset.value;

    pill.classList.toggle("active");

    if (pill.classList.contains("active")) {
      if (!currentFilters[filterGroup].includes(value)) {
        currentFilters[filterGroup].push(value);
      }
    } else {
      currentFilters[filterGroup] = currentFilters[filterGroup].filter(v => v !== value);
    }

    updateActiveFiltersDisplay();
    renderRestaurants();
  });

  // Search input
  document.getElementById("filters-container").addEventListener("input", (e) => {
    if (e.target.id === "search-input") {
      currentFilters.search = e.target.value;
      renderRestaurants();
    }
  });

  // Clear filters
  document.getElementById("clear-filters-btn").addEventListener("click", clearAllFilters);

  // Active filter removal
  document.getElementById("active-filters").addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".remove-filter-btn");
    if (!removeBtn) return;

    const tag = removeBtn.parentElement;
    const type = tag.dataset.type;
    const value = tag.dataset.value;

    currentFilters[type] = currentFilters[type].filter(v => v !== value);
    
    // Update pill state
    const pill = document.querySelector(`.filter-pill[data-value="${value}"]`);
    if (pill) pill.classList.remove("active");

    updateActiveFiltersDisplay();
    renderRestaurants();
  });

  // Sort select
  document.getElementById("sort-select").addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderRestaurants();
  });

  // Shortlist buttons in restaurant cards
  document.getElementById("restaurant-grid").addEventListener("click", (e) => {
    const btn = e.target.closest(".shortlist-btn");
    if (btn) {
      toggleShortlist(btn.dataset.id);
    }
  });

  // Shortlist panel
  document.getElementById("clear-shortlist-btn").addEventListener("click", clearShortlist);
  document.getElementById("shortlist-grid").addEventListener("click", (e) => {
    const btn = e.target.closest(".remove-shortlist-btn");
    if (btn) {
      toggleShortlist(btn.dataset.id);
    }
  });

  // Modal close on overlay click
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.setAttribute("aria-hidden", "true");
        overlay.classList.remove("open");
      }
    });
  });

  // Keyboard accessibility
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.open").forEach(modal => {
        modal.setAttribute("aria-hidden", "true");
        modal.classList.remove("open");
      });
    }
  });

  // Sticky nav scroll highlight
  const sections = ["quiz", "filters", "restaurants", "shortlist", "about"];
  const navPills = document.querySelectorAll(".nav-pill");

  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -70% 0px",
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id.replace("-section", "").replace("-list", "");
        navPills.forEach(pill => {
          pill.classList.toggle("active", pill.dataset.section === sectionId);
        });
      }
    });
  }, observerOptions);

  document.querySelectorAll("section[id]").forEach(section => {
    observer.observe(section);
  });

  // Smooth scroll for nav pills
  navPills.forEach(pill => {
    pill.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = pill.getAttribute("href");
      document.querySelector(targetId).scrollIntoView({ behavior: "smooth" });
    });
  });
}
