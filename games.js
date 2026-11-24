// The list of games on the hub.
//
// To add a game: copy one entry, change it, and push.
//   title  – what the link says
//   path   – where it lives on this site: "/<RepoName>/" plus the start file if it isn't index.html
//   url    – use instead of path for a game hosted somewhere else
//   blurb  – one plain sentence about it
//   also   – optional extra links: [["Label", "/path"], ...]
//
// Groups show in the order of GROUPS. An entry with no path or url is skipped.

window.GROUPS = ["Quick games", "Learning", "Strategy", "Maps and makers", "Tools"];

window.GAMES = [
  // Quick games
  { group: "Quick games", title: "Bugtower", path: "/Bugtower/main.html",
    blurb: "Defend the core from bug swarms with math. Hit the same spot twice and they start routing around it." },
  { group: "Quick games", title: "Graham Throws Veggies at Liam", path: "/Grahampunchesliam/BugKillerTD_0_1_9.html",
    blurb: "Tower defense, with vegetables." },
  { group: "Quick games", title: "Space Flier", path: "/SpaceFlier/",
    blurb: "Light space combat in 3D." },
  { group: "Quick games", title: "Canyon Flight", path: "/Canyon/index%20(5).html",
    blurb: "Fly a plane down a 3D canyon." },
  { group: "Quick games", title: "Chess Dungeon Crawler", path: "/Chesscrawler/chess_dungeon.html",
    blurb: "A dungeon crawl where every character moves like a chess piece." },
  { group: "Quick games", title: "Penrose Checkers", path: "/PennyCheckers/game.html",
    blurb: "Checkers on a Penrose tiling." },
  { group: "Quick games", title: "Charged Particle Slalom", path: "/sandbox/Slalom/",
    blurb: "Place positive and negative charges to steer 100 particles through the gates." },

  // Learning
  { group: "Learning", title: "Numberquizzer", url: "",   // TODO: Netlify address
    blurb: "Elementary maths and English, drilled and assessed." },
  { group: "Learning", title: "Geoquiz", path: "/Geoquiz/",
    blurb: "Twenty-odd geography quizzes on a 3D globe and regional maps." },
  { group: "Learning", title: "Vocabulary", path: "/sandbox/Vocab/",
    blurb: "Flashcards and spaced repetition, with difficulty that adapts." },
  { group: "Learning", title: "Drillsword", path: "/drillsword/",
    blurb: "Read a Bible verse, guess the book, chapter and verse. In English, Greek, Hebrew or Latin." },

  // Strategy
  { group: "Strategy", title: "Wormhole", path: "/Wormhole/",
    blurb: "A minimalist 4X space sim about information, financing, and where you put the shortcuts." },
  { group: "Strategy", title: "Statecraft", path: "/Statecraft/",
    blurb: "Two classic board games of diplomacy and conquest, on any polygon map." },
  { group: "Strategy", title: "Air War", path: "/Airbases/",
    blurb: "Real-time air war on a 3D globe: hold cities, build airbases, bomb the other side." },
  { group: "Strategy", title: "Oil & Gas Tycoon", path: "/Tycoon/",
    blurb: "Find cheap crude, refine it, and ship it to the towns that pay." },
  { group: "Strategy", title: "Roman Dynasty", path: "/Paterfamilias/",
    blurb: "Hot-seat Rome: the first family to produce four emperors in a row wins." },
  { group: "Strategy", title: "Natac", path: "/Natac/",
    blurb: "A Catan-style game on maps of five-, six- and seven-sided tiles.",
    also: [["Blitz", "/Natac/blitz.html"], ["War", "/Natac/combat.html"], ["Hexwar", "/Natac/hexwar/"]] },
  { group: "Strategy", title: "Regiments", path: "/Regiments/v2/",
    blurb: "Civil War real-time strategy." },
  { group: "Strategy", title: "Space RTS", path: "/Planerts/space-rts/",
    blurb: "Real-time strategy boiled down: steer photons, colonize planets." },
  { group: "Strategy", title: "Hold the High Ground", path: "/Isolines/game.html",
    blurb: "A battle fought over contour-line terrain." },

  // Maps and makers
  { group: "Maps and makers", title: "Argent Lion Rampant", path: "/ArgentLionRampant/",
    blurb: "Design coats of arms and flags." },
  { group: "Maps and makers", title: "Fantasy Map Creator", path: "/Erosion/FantasyMapCreator.html",
    blurb: "Grow a fantasy map from eroded terrain." },
  { group: "Maps and makers", title: "Contour Map Creator", path: "/Isolines/",
    blurb: "Make terrain maps drawn in contour lines." },
  { group: "Maps and makers", title: "PlanGen", path: "/plangen/PlanGen.html",
    blurb: "Generate a planet, then edit it or start a civilization on it.",
    also: [["Planet editor", "/plangen/planet-editor.html"], ["Civ prototype", "/plangen/game/"]] },
  { group: "Maps and makers", title: "GeoJSON Map Editor", path: "/mapdraw/",
    blurb: "Split, group and redraw map regions without breaking their borders." },
  { group: "Maps and makers", title: "Country-Centered Projections", path: "/sandbox/country-map-projections/",
    blurb: "Put any country at the middle of the world map." },
  { group: "Maps and makers", title: "Fractal Terrain", path: "/sandbox/fractal-terrain-isolines.html",
    blurb: "Fractal landscapes drawn as contour lines." },
  { group: "Maps and makers", title: "Kaleidoscope Designer", path: "/sandbox/kaleidoscope-designer/",
    blurb: "Make kaleidoscope, snowflake and mandala patterns to color in." },
  { group: "Maps and makers", title: "Loop Lab", path: "/sandbox/bleuje-playground/",
    blurb: "Write code on the left, watch a seamless animation loop on the right." },
  { group: "Maps and makers", title: "Loop Breeder", path: "/sandbox/loop-breeder/",
    blurb: "Keep the animation loops you like and let them have children." },

  // Tools
  { group: "Tools", title: "Dynamic Pie", path: "/DynamicPie/",
    blurb: "Turn nested data into a sunburst chart." },
  { group: "Tools", title: "Pomodoro Day Planner", path: "/pomodoro/",
    blurb: "Plan the day in pomodoros." },
];
