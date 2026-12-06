/* ============================================================
   COURSE CONTENT — data-driven primers, prep quizzes, retrieval
   starters and practice sets. Chapters 1-5 / Weeks 1-5 are
   authored below; ch6-11 / w6-13 are appended in a later pass.
   Sources: Session 1-5 slide PDFs, Assignments_Assessment_Pack,
   and this book's own chapter text. Every question/model answer
   uses only methods taught in those sources (no outside formulas).
   ============================================================ */
const COURSE_CONTENT = {

/* ---------- 10-minute primers (read BEFORE class) ---------- */
primers:{
  ch1:{ title:"Buildings as life-support systems", html:`
    <p>This course is not about bolting "green features" onto a finished design — it is about designing buildings for <b>humans and nature</b> from the very first line you draw.</p>
    <p>Here is the idea in one thought experiment. Imagine you are sealed inside a perfectly insulated building. To survive, you would have to actively control a short list of things: <b>oxygen, carbon dioxide, temperature, water, food, energy and waste</b>. Do that, and you have just designed a life-support system for human comfort and health. That is exactly what environmental architecture does for real buildings, all the time, usually invisibly.</p>
    <p>Now zoom out. The built environment always sits between people and nature — it is a <b>controller</b> of that relationship. A building that blocks excessive summer heat is a good controller. A building that blocks that heat but also blocks every view and every breath of fresh air is a bad controller. Environmental design is the skill of finding the <b>balance</b> between protecting people and staying connected to the natural world outside.</p>
    <p>There is a second responsibility too: environmental architecture <b>cares for the natural environment itself</b>, not only for the people inside. In nature, resources such as oxygen and heat regulate themselves through natural cycles, with nobody metering them. Good design works with those cycles instead of fighting them.</p>
    <p>The whole course rests on <b>four pillars</b>: how buildings affect natural forces, how to design for biodiversity, how to create comfortable naturally-cool spaces, and how to calculate these forces with real numbers.</p>
    <p class="note">Remember the one-line summary for the quiz: <b>every line you draw is an environmental decision.</b></p>` },

  ch2:{ title:"The concept equation", html:`
    <p>A design concept is not a mood, a material palette or an adjective — it is the <b>DNA of your building</b>: a single guiding principle that organises every decision you make, and the one answer you can give to almost any question a critic asks.</p>
    <p>This course writes that principle as an equation: <b>Design Intention + Environmental Force + Spatial Strategy.</b> The intention is what you want the building to do for its users. The environmental force is a real condition of the site — natural (sun, wind, rain) or man-made (noise, a neighbouring view, traffic). The spatial strategy is the concrete architectural move that responds to that force in service of the intention.</p>
    <p>Put together: "Due to cool northern wind, the building has a V-shape with large openings connecting north and south" is a full concept statement — it names a force (wind) and a strategy (the V-shape and openings) in service of an intention (comfortable, ventilated interior spaces).</p>
    <p>Compare that with statements students often reach for first: "my building is wavy," "my building is modern," "my building teaches people about the environment." Each one sounds like a concept but is actually just an <b>adjective or a vague ambition</b> — none of them name an environmental force, and none of them name a spatial strategy that responds to one. They describe the building; they do not explain <em>why</em> it exists in this form on this site.</p>
    <p class="note">Two takeaways to remember: if you remove the concept, the building loses its architecture. And the site — its forces, natural or man-made — defines everything a strong concept can be.</p>` },

  ch3:{ title:"Biodiversity vs. greening", html:`
    <p>Biodiversity is the variation of species in an area, and it operates at every scale a designer touches — interior, building, city block, street, and the whole city. Architecture is never neutral toward it: every building affects biodiversity, positively or negatively, whether the designer intended it or not.</p>
    <p>The important distinction this week is between <b>biodiversity design</b> and <b>greening</b>. Greening is simply adding vegetation to a building or space, often with species chosen mainly for how they look — a purely visual or "feel-good" outcome. Biodiversity design starts from a completely different question: <b>"what environmental jobs need to be done here, and can living systems do them?"</b> Species choice must suit the function, not just the eye.</p>
    <p>What jobs can living systems actually do? Five, from this week's examples: <b>thermal protection</b> (New Street Square, London); <b>protection from noise and pollution</b> (Ian Martin Group offices); <b>regulation of microclimate</b> (New York's Central Park cools its surroundings); <b>habitat restoration and connectivity</b> (Hunter's Point South Waterfront Park); and <b>UHI and stormwater management</b> (Ketcheson Neighbourhood Park). Urban Heat Island (UHI) is worth remembering on its own: it is the phenomenon where urban materials — pavement, roofs, walls — store heat all day and eject it back into the air after sunset, keeping cities measurably hotter at night.</p>
    <p class="note">Used this way, biodiversity is not decoration — it is a tool that can restore nature instead of removing it, and it can drive the design concept itself, standing in for an environmental force in last week's equation.</p>` },

  ch4:{ title:"Arguing for biodiversity", html:`
    <p>This week the course shifts from designing to arguing. The scenario: parliament is debating a motion that biodiversity requirements must become a <b>non-negotiable, fully funded</b> part of every major urban development in Egypt. Four stakeholder groups argue it from different interests — <b>Developers, Designers, Environmentalists, and the Financial sector</b> — because in real practice biodiversity is usually the first thing cut when a budget gets tight, and someone has to be able to argue for it under real pressure.</p>
    <p>What makes an argument strong, regardless of which side you are on? Three ingredients: a clear <b>claim</b>, <b>evidence</b> that supports it, and — critically — <b>anticipating what the other side will say</b> and having a response ready. An argument that only states a claim and stops there is weak; the moment your opponent raises an obvious objection you haven't prepared for, the argument collapses.</p>
    <p>You will use an LLM as a coach to prepare, not as a ghost-writer. The recommended approach is a structured sequence: get a neutral briefing on the topic, understand your own role's perspective specifically, learn the other three groups' likely positions, generate sharp counterarguments against those positions, gather references, and finally draft a short opening statement in your own words. The AI's job is to sharpen your thinking before the debate — the arguing itself is yours.</p>
    <p class="note">Grading weights depth and quality of argument the most (40%), then engagement with opposing perspectives and presentation/creativity (30% each) — so the strongest preparation is anticipating your opponents, not polishing your own slides.</p>` },

  ch5:{ title:"Sun: light and heat, located by two angles", html:`
    <p>Ever wondered why some buildings feel like ovens while others stay naturally cool? The sun is the reason — and it gives a building two things at once: <b>light</b> and <b>heat</b>. A designer must manage both, and to manage them you need to know exactly where the sun is at any given moment.</p>
    <p>The sun's position is never fixed. It changes hour by hour (rising in the east, setting in the west) and season by season (higher in summer, lower in winter) — no two days of the year have exactly the same daytime length. Three dates mark the extremes: the <b>summer solstice (21 June)</b> has the longest daytime hours; the <b>winter solstice (21 December)</b> has the shortest; and the <b>equinox (21 March and 21 September</b>, the only two days each year this happens) is when daytime and nighttime hours are exactly equal.</p>
    <p>To make this usable for design, the sun's position is simplified into two angles. <b>Altitude</b> is how high the sun sits above the horizon — 0° on the horizon, 90° directly overhead. <b>Azimuth</b> is the sun's compass direction, measured from north or south. Together, these two angles let a designer locate the sun at any hour of any day and predict exactly how its rays will strike a building's surfaces.</p>
    <p>Alexandria sits at roughly <b>31°N</b>. In summer its noon sun climbs high overhead, while its early-morning and late-afternoon sun sits low, near the east and west respectively. In winter the sun stays low all day, tracking mostly across the <b>southern</b> sky.</p>
    <p class="note">This is why designers read a <b>sun-path diagram</b> before they design a façade — it plots altitude and azimuth for every hour and month at a given latitude, on one chart.</p>` },

  ch6:{ title:"Orientation: three scales, one hot-climate rule", html:`
    <p>Orientation is a free move — before you add insulation, glazing or shading, simply turning the building can change how much heat it gains, at zero extra material cost. This week breaks that one idea into three scales designers work at.</p>
    <p><b>Building mass orientation</b> is how the whole building volume sits on the site — which way its long axis points, which facade faces which direction. <b>Zonal orientation</b> is one level down: placing functions with particular requirements into the parts of the building that can supply those conditions — for example, banking heat-tolerant service spaces (stairs, stores, toilets) on the hottest exposure as a <b>thermal buffer</b>, while putting sensitive occupied spaces where conditions are gentler. <b>Spatial (space) orientation</b> is the finest scale: inside a single room, finding a solution to several <b>conflicting factors</b> at once — natural ventilation, daylighting, shading, view and energy — which don't all want the same window in the same wall.</p>
    <p>All three scales are governed by one <b>hot-climate rule</b>: design the mass, the zones and the spaces to <b>reject as much summer solar radiation as possible</b>, while still admitting a controlled amount of sun in winter, when it is welcome rather than punishing.</p>
    <p>The <b>east–west long-axis idea</b> puts this into a single design move: stretching a building's long axis east–west gives it large north and south faces (easy to shade, because the sun sits high there) and small east and west faces (hard to shade, because the sun is low and side-on there). Rotating the same footprint 90° to a north–south long axis flips this, exposing large east/west faces to harsh, hard-to-block low sun.</p>
    <p class="note">Remember for the quiz: orientation costs nothing extra to build, but choosing wrong can cost a great deal in cooling energy for the life of the building.</p>` },

  ch7:{ title:"The building skin as an energy filter", html:`
    <p>A building's skin — its walls, glazing and roof — is not just an aesthetic surface. It is a filter that constantly trades heat between inside and outside. This week gives that trade a number: the <b>Overall Thermal Transfer Value (OTTV)</b>, the average rate of heat flowing through every square metre of envelope, combining conduction through opaque material and solar gain through glass into one figure.</p>
    <p>Two ideas make OTTV usable. The first is the <b>U-value</b> (W/m²K): how fast heat passes through 1 m² of a construction for every 1°C of temperature difference across it — a <b>lower</b> U-value means a better insulator. Ordinary glazing typically has a U-value several times higher than an insulated wall, so glass usually dominates a facade's heat loss/gain even where it covers a minority of the area.</p>
    <p>The second is <b>Window-to-Wall Ratio (WWR)</b>: the fraction of a facade's area that is glazing rather than opaque wall. Because glass both conducts heat faster than wall <em>and</em> lets in direct solar gain, WWR is one of the most powerful levers a designer has over OTTV — more glass on a sun-struck facade multiplies both effects.</p>
    <p>Put together: OTTV is calculated surface by surface (each wall, window and roof), summed, then divided by total floor area, and compared against a target. A building that fails the target is trading too much heat through its skin for its size — and the fix is almost always to touch the glazing and its shading before anything else.</p>
    <p class="note">Every gram of insulation you add to a wall matters less than what you do with the window next to it.</p>` },

  ch8:{ title:"Same volume, different skin: SA/V", html:`
    <p>Two buildings can enclose exactly the same volume of usable space and still perform completely differently — because they don't have to be wrapped in the same amount of skin. This week's idea is the <b>surface-area-to-volume ratio (SA/V)</b>: total external surface area divided by enclosed volume. A <b>compact</b> form (close to a cube) wraps its volume in the least possible skin; an articulated, elongated or fragmented form wraps the same volume in far more.</p>
    <p>Why does this matter? The skin is where a building exchanges heat with the outside — far more readily than the solid core ever does. So a <b>low SA/V</b> (compact) building has less surface through which to gain or lose heat, and generally needs less energy to stay comfortable. A <b>high SA/V</b> (spread-out) building has more skin, meaning more heat exchange — but also more opportunity for daylight, views and cross-ventilation, because more of the plan sits near an exterior wall.</p>
    <p>This is the <b>compactness trade-off</b> at the heart of the chapter: compact form saves energy but can starve interior spaces of light, view and fresh air; a more spread-out form gives every space access to the outside but pays for it in extra envelope. Neither is universally "best" — the right answer depends on climate, and on what Chapters 7, 9 and 10 later demand of the same facades (OTTV, shading, daylight).</p>
    <p class="note">SA/V tells you <em>how much</em> skin you have to design well; OTTV (Chapter 7) tells you <em>how good</em> that skin actually is.</p>` },

  ch9:{ title:"Solar control: shading the sun, not just the window", html:`
    <p><b>Solar control</b> is simply another name for shading: putting an external device over a window so the sun's direct rays don't fall on the glazing at all, rather than trying to block heat after it's already inside. Two things decide what device a window needs: <b>microclimate</b> (is this facade generally hot or sheltered?) and <b>orientation</b> (which way does it face, and therefore what solar angles does it actually receive?).</p>
    <p>The sun's position — recall Chapter 5's <b>altitude</b> (height above horizon) and <b>azimuth</b> (compass direction) — is different for every facade and every season, so there is no single shading device that works everywhere. Because angles change with season too, the first design decision is always: am I shading this window in <b>summer, winter, or both</b>?</p>
    <p>Three device families cover almost every case. A <b>horizontal overhang</b> (or horizontal louvers/screen) blocks a <b>high</b> sun — it suits facades that see high-altitude sun, typically south at this latitude. <b>Vertical louvers (fins)</b> block a <b>low, side-on</b> sun — needed where the azimuth swings wide and altitude stays low, typically east and west. <b>Egg-crate</b> devices combine horizontal and vertical elements for facades facing intermediate, corner directions, or a sun that is both low and swinging widely.</p>
    <p>The core design skill is matching device to position: read where the sun actually is (altitude and azimuth) for the facade and season in question, and choose — or size — a device that blocks <b>both</b> components of that ray.</p>
    <p class="note">A north facade in Alexandria receives almost no direct sun most of the year — treating every facade the same is the single biggest shading mistake.</p>` },

  ch10:{ title:"Daylight, not just more glass", html:`
    <p><b>Daylight</b> and <b>sunlight</b> are not the same thing, and this chapter depends on knowing the difference. Sunlight is a focused, orientation-dependent beam of light and heat — it exists only on clear days, creates sharp bright and dark patches, and is hard to work by. Daylight (skylight) is the diffuse, even light scattered by the whole sky dome — present on both clear and overcast days, and what you actually want filling a workspace.</p>
    <p>We measure daylight with the <b>Average Daylight Factor (ADF)</b>: the percentage of the light available outside that, on average, reaches the working plane inside a room. A <b>healthy ADF sits between 3% and 6%</b> — too low and the room feels dim and needs artificial light all day; too high usually means glare and unwanted heat gain riding in with all that glass.</p>
    <p>Four levers control ADF, and all four are things a designer can change directly: <b>window area</b> (bigger windows generally raise ADF), <b>glazing transmittance</b> (how much light the glass itself lets through), the <b>angle of visible sky</b> (how much unobstructed sky the window can actually "see," which balconies and nearby buildings sharply reduce), and <b>interior surface reflectance</b> (light-coloured walls, ceilings and floors bounce daylight further into the room).</p>
    <p>The skill this week is not "add more window" — it's balancing all four levers so a room hits 3–6% ADF with the least glass possible, because every extra square metre of glazing also raises OTTV (Chapter 7) and often needs shading (Chapter 9).</p>
    <p class="note">Painting a facing wall outside your window white is a free, glazing-free way to raise both angle of visible sky and reflectance at once.</p>` },

  ch11:{ title:"Ventilation: moving air for free", html:`
    <p><b>Ventilation</b> is the delivery of fresh air to occupants — it can be natural, mechanical, or a hybrid of both. <b>Natural ventilation</b> uses nothing but the laws of physics to drive that airflow, and it earns its place in a hot-climate course for concrete reasons: it <b>cuts energy use</b> (no fans, no chillers), it removes hot stale air and replaces it with cooler fresh air, it improves <b>Indoor Air Quality (IAQ)</b> and occupant health, and it connects people to the outside — a real psychological comfort benefit even when the air isn't perfectly cool.</p>
    <p>Two distinct mechanisms drive it. <b>Wind-driven (pressure-induced)</b> ventilation relies on pressure differences around a building pushing air through openings — as <b>single-sided</b> ventilation (one opening, shallow reach) or <b>cross</b> ventilation (openings on different pressure zones, much deeper reach). <b>Buoyancy-driven (temperature-induced)</b> ventilation — the <b>stack / solar chimney</b> effect — needs no wind at all: warm air is lighter, rises, and escapes through a high opening, drawing cooler air in through a low one; the taller the stack and the bigger the temperature difference, the stronger the draw.</p>
    <p>We quantify how well a space is ventilated with the <b>air change rate, or ACH</b>: the number of times a room's entire volume of air is replaced every hour. A high ACH generally means fresher, cooler indoor air; a sealed room with no ACH quickly grows stale and warm as occupants use up oxygen and add heat and moisture.</p>
    <p class="note">Ventilation isn't only about comfort on a warm day — it's also about basic indoor air quality and health, which matters even when the temperature is fine.</p>` }
},

/* ---------- Pre-class prep quizzes: 5 MCQ, from the primer only ---------- */
prep:{
  ch1:[
    {q:"What is this course's approach to environmental design, per the primer?", opts:["Adding green features to a finished design","Designing for humans and nature from the very first line drawn","Only reducing a building's energy bill","Decorating interiors with plants"], a:1, why:"The course is explicitly about designing for humans and nature from the start, not bolting features on at the end."},
    {q:"In the sealed-building thought experiment, which of these is one of the things you must actively control to survive?", opts:["Furniture style","Oxygen","Wall paint colour","Window brand"], a:1, why:"The list included oxygen, CO2, temperature, water, food, energy and waste."},
    {q:"The built environment is described as a ______ of the relationship between people and nature.", opts:["mirror","controller","enemy","decoration"], a:1, why:"It is a controller — good if it blocks excess heat, bad if it also blocks the view."},
    {q:"Which of the four pillars involves calculating environmental forces with numbers?", opts:["Life between buildings","Nature protection","Comfort and human-nature relationship","Building physics"], a:3, why:"Building physics (Pillar 4) is where you calculate forces such as OTTV, ADF and ACH."},
    {q:"Complete the course's one-line summary: 'Every line you draw is a(n) ______.'", opts:["aesthetic choice","environmental decision","structural risk","budget item"], a:1, why:"“Every line you draw is an environmental decision” is the course's central framing."}
  ],
  ch2:[
    {q:"A design concept is best described as:", opts:["A mood board of materials","The guiding principle that organises every design decision","A list of green features","The client's preferred colour scheme"], a:1, why:"It's called the DNA of your building — the one guiding principle behind every decision."},
    {q:"The concept equation is Design Intention + ____ + Spatial Strategy.", opts:["Client Budget","Environmental Force","Site Area","Building Height"], a:1, why:"Design Intention + Environmental Force + Spatial Strategy."},
    {q:"Why does 'my building is wavy' fail as a concept statement?", opts:["It's too short","It's just an adjective — it names no environmental force and no strategy responding to one","It uses the wrong units","It doesn't mention the client"], a:1, why:"It describes form only; it names no force and no strategy tied to an intention."},
    {q:"An environmental force in the concept equation can be:", opts:["Only a natural force like wind","Only a man-made force like noise","Natural or man-made","Only the client's opinion"], a:2, why:"Forces can be natural (sun, wind, rain) or man-made (noise, traffic, a neighbour's view)."},
    {q:"According to this week's key takeaways, if you remove the concept from a building:", opts:["Nothing changes","The building loses its architecture","The building becomes greener","Construction costs fall"], a:1, why:"“If you remove the concept, the building loses its architecture” is one of the key takeaways."}
  ],
  ch3:[
    {q:"Greening is best defined as:", opts:["Designing living systems to perform specific environmental jobs","Adding vegetation to a space, often chosen mainly for visual/feel-good effect","Exactly the same thing as biodiversity design","Removing all vegetation from a site"], a:1, why:"Greening is species choice for looks; biodiversity design is species choice for function."},
    {q:"Biodiversity design starts from which question?", opts:["What looks best in the render?","What environmental jobs need doing, and can living systems do them?","What's the cheapest planting option?","What did the last project use?"], a:1, why:"That is the defining question of biodiversity design, as opposed to greening."},
    {q:"Which of these is NOT one of the five environmental jobs living systems can perform, per this week's examples?", opts:["Thermal protection","Habitat restoration and connectivity","UHI and stormwater management","Aesthetic branding for a marketing campaign"], a:3, why:"The five real jobs are thermal protection, noise/pollution protection, microclimate regulation, habitat restoration/connectivity, and UHI/stormwater management — aesthetic branding is not one of them."},
    {q:"A roof planted only with imported ornamental flowers, chosen purely because they photograph well, is:", opts:["Biodiversity design","Greening","Habitat restoration","UHI mitigation"], a:1, why:"Species were chosen for looks, not for a job — that's greening, not biodiversity design."},
    {q:"Architecture's impact on biodiversity is best described as:", opts:["It never affects biodiversity","It always affects biodiversity, positively or negatively","It only affects biodiversity in rural sites","It only affects biodiversity if plants are used"], a:1, why:"Architecture always affects biodiversity, whether the designer intends it or not."}
  ],
  ch4:[
    {q:"How many stakeholder perspectives argue the biodiversity motion in this week's debate?", opts:["Two","Three","Four","Five"], a:2, why:"Four: Developers, Designers, Environmentalists, and the Financial sector."},
    {q:"Per this week's session, what makes an argument strong?", opts:["Speaking the loudest","A claim, evidence, and anticipating the counterargument","A long speech with no rebuttal","Repeating the claim several times"], a:1, why:"Claim + evidence + anticipating the counter is the formula for a strong argument."},
    {q:"The debate motion concerns whether biodiversity requirements should be:", opts:["Optional and unfunded","A non-negotiable, fully funded component of major urban developments in Egypt","Banned outright","Left entirely to individual architects"], a:1, why:"That is the exact motion under debate."},
    {q:"The recommended use of an LLM before the debate is to:", opts:["Have it write your whole speech to read aloud","Use it to build your own knowledge — briefing, role perspective, counterarguments, references, and a draft opening statement","Ignore it completely","Use it only as a spell-checker"], a:1, why:"The LLM is a coach that sharpens your own preparation, not a ghost-writer."},
    {q:"Per the grading criteria, which factor is weighted the most?", opts:["Presentation quality and creativity (30%)","Engagement with opposing perspectives (30%)","Depth and quality of arguments (40%)","Length of speaking time"], a:2, why:"Depth and quality of arguments is weighted 40%, the largest single component."}
  ],
  ch5:[
    {q:"The sun gives a building two things a designer must manage. What are they?", opts:["Light and heat","Heat and wind","Light and humidity","Wind and rain"], a:0, why:"Sun brings both light and heat — both need managing."},
    {q:"The altitude angle tells you:", opts:["The sun's compass direction","How high the sun is above the horizon","How far away the sun is","What time zone you are in"], a:1, why:"Altitude is height above the horizon, from 0° to 90°."},
    {q:"The azimuth angle tells you:", opts:["How high the sun is above the horizon","The sun's compass direction","The outdoor air temperature","The season of the year"], a:1, why:"Azimuth is the sun's compass direction, measured from north or south."},
    {q:"The equinox (21 March / 21 September) is the day when:", opts:["Daytime and nighttime hours are equal","It is the longest day of the year","It is the shortest day of the year","The sun reaches its highest point of the year"], a:0, why:"Equinox means equal day and night — not the longest day (that's the summer solstice)."},
    {q:"In Alexandria, the winter sun stays low and tracks mainly across the:", opts:["Northern sky","Southern sky","Directly overhead","Western sky only"], a:1, why:"In winter, Alexandria's sun stays low, tracking mostly across the southern sky all day."}
  ],
  ch6:[
    {q:"What is 'zonal orientation'?", opts:["Turning the whole building's long axis to face a direction","Placing functions with particular requirements into the parts of the building that can supply those conditions","Choosing an exterior wall colour","Rotating a single window frame"], a:1, why:"Zonal orientation is about placing functions (e.g. services vs offices) in the zones that suit their needs, one level below the whole-mass scale."},
    {q:"The hot-climate orientation rule is to:", opts:["Admit as much sun as possible year round","Reject summer sun while admitting a controlled amount of winter sun","Block all sun in every season","Ignore sun and design only for wind"], a:1, why:"Reject summer radiation, admit a controlled amount of welcome winter sun — the seasonal asymmetry behind hot-climate orientation."},
    {q:"An east–west long-axis building has its LARGE faces pointing:", opts:["East and west — small, hard-to-shade faces","North and south — large, easy-to-shade faces","Only south","Only up, toward the roof"], a:1, why:"An E-W long axis puts the large faces to north and south, where the sun is high and easy to shade, minimising the small east/west faces."},
    {q:"Two identical floor plates are rotated 90° relative to each other on the same site. Per the primer, what happens to their cooling energy needs?", opts:["Nothing — orientation never affects cooling energy since materials are unchanged", "They can differ substantially, because rotation changes which facades catch the sun", "They always increase together", "Only zonal orientation matters, mass orientation doesn't"], a:1, why:"Orientation is a free move precisely because rotating the same materials changes which facades face the sun and therefore changes cooling energy needs."},
    {q:"Spatial (space) orientation is about resolving which set of conflicting factors at once?", opts:["Only structural loads", "Natural ventilation, daylighting, shading, view and energy", "Only budget constraints", "Only material palette choices"], a:1, why:"Spatial orientation finds a solution to several conflicting factors together: ventilation, daylighting, shading, view and energy."}
  ],
  ch7:[
    {q:"OTTV measures:", opts:["Overall Thermal Transfer Value — the average heat transfer per m² of envelope", "Outdoor Temperature Trend Variable", "Overall Total Ventilation Volume", "Optimal Thermal Target Value"], a:0, why:"OTTV is the Overall Thermal Transfer Value — average heat transfer per square metre of the building's envelope."},
    {q:"A U-value tells you:", opts:["How fast heat passes through 1 m² of a construction per 1°C difference — lower is better", "How much glass is on a facade", "The colour of a material", "The compass direction a facade faces"], a:0, why:"U-value (W/m²K) is the rate of heat transfer per unit area per degree of temperature difference; lower means better insulation."},
    {q:"Which statement about glazing vs. wall U-values is correct, per the primer?", opts:["Glazing typically has a much lower U-value than wall, so glass performs better", "Glazing typically has a much higher U-value than wall, so glass usually dominates heat transfer", "They are always identical", "U-value doesn't apply to glazing"], a:1, why:"Ordinary glazing conducts heat several times faster (much higher U-value) than an insulated wall."},
    {q:"WWR stands for ___, and is a powerful OTTV lever because ___", opts:["Window-to-Wall Ratio; glass conducts faster and admits solar gain", "Wall-to-Window Ratio; walls absorb more heat than glass", "Weather Window Rating; it predicts rainfall", "Window Ventilation Rate; it measures airflow"], a:0, why:"WWR = Window-to-Wall Ratio; because glass both conducts faster and lets solar gain in, WWR strongly drives OTTV."},
    {q:"OTTV is calculated by:", opts:["Guessing from experience", "Computing heat transfer surface by surface, summing, and dividing by floor area", "Measuring only the roof", "Counting only glazing area"], a:1, why:"OTTV is computed surface by surface, summed, then divided by total floor area and compared to a target."}
  ],
  ch8:[
    {q:"SA/V ratio is defined as:", opts:["Total external surface area divided by enclosed volume", "Total volume divided by floor area", "Number of facades divided by storeys", "Window area divided by wall area"], a:0, why:"SA/V = total external surface area ÷ enclosed volume."},
    {q:"Which statement matches the primer on compact form?", opts:["A compact (low SA/V) form is always the best choice regardless of climate or daylight needs", "Compact form saves energy but trades off daylight, view and cross-ventilation access", "Compact form always performs worse thermally", "SA/V has no relationship to energy use"], a:1, why:"Compact form saves energy (less skin) but can starve interior spaces of light, view and fresh air — the compactness trade-off."},
    {q:"Two buildings enclose the same volume. The one with MORE external skin area has:", opts:["A lower SA/V", "A higher SA/V", "An identical SA/V", "An undefined SA/V"], a:1, why:"More skin for the same volume means a higher surface-area-to-volume ratio."},
    {q:"Why does the skin matter more than the core for heat exchange?", opts:["The skin exchanges heat with the outside far more readily than the solid core", "The core is always hotter than the skin", "The skin has no thermal properties", "Heat only moves through floors"], a:0, why:"The building skin trades heat with the outside much more easily than the solid core does."},
    {q:"How do SA/V and OTTV relate?", opts:["They are unrelated", "SA/V sets how much skin you have; OTTV sets how good each square metre of it is", "OTTV replaces the need for SA/V", "SA/V only applies to roofs"], a:1, why:"SA/V (how much skin) and OTTV (how good that skin is) are two views of the same envelope physics."}
  ],
  ch9:[
    {q:"Architectural solar control is:", opts:["An external device over a window that blocks the sun before it reaches the glazing", "A dark tint applied to the inside of the glass", "A mechanical air-conditioning unit", "A type of wall insulation"], a:0, why:"Solar control means an external device placed so solar rays don't fall on the glazing at all."},
    {q:"True or false, per the primer: the north facade needs the same shading device as the west facade.", opts:["True — all facades need an identical device", "False — each facade sees different solar angles and needs a device matched to its own orientation", "True, because the sun is symmetric in all directions", "False, because no facade anywhere ever needs shading"], a:1, why:"Different facades receive different solar angles through the day and year, so each needs its own matched device."},
    {q:"A horizontal overhang is best matched to:", opts:["A low, side-on sun", "A high sun (e.g. typically south-facing at this latitude)", "Total darkness", "Any orientation equally well"], a:1, why:"Horizontal devices block a high sun efficiently; a low, side-on sun slips underneath them."},
    {q:"Vertical louvers (fins) are best matched to:", opts:["A high overhead sun", "A low, side-on sun typically seen on east/west facades", "North-facing walls only", "Roof surfaces"], a:1, why:"Vertical fins block a low, side-on sun by intercepting its wide azimuth swing — typical of east/west facades."},
    {q:"Before choosing a device, a designer must first decide:", opts:["The paint colour of the facade", "Whether shading is needed in summer, winter, or both", "The client's favourite material", "The building's total floor area"], a:1, why:"Because solar angles change with season, you must first decide which season(s) you're shading for."}
  ],
  ch10:[
    {q:"The key difference between sunlight and daylight (skylight) is:", opts:["Sunlight is diffuse and even; daylight is a focused beam", "Sunlight is a focused, orientation-dependent beam; daylight (skylight) is diffuse and even from the whole sky", "They are exactly the same thing", "Daylight only exists on clear days"], a:1, why:"Sunlight is a focused, orientation-dependent beam; daylight (skylight) is the diffuse, even light from the whole sky dome, present on clear and overcast days alike."},
    {q:"ADF measures:", opts:["The percentage of outside light that, on average, reaches the working plane inside", "The total lux level outdoors", "The window-to-wall ratio", "The U-value of the glazing"], a:0, why:"The Average Daylight Factor is the percentage of external light reaching a point (averaged across the room)."},
    {q:"'More glass always means more daylight and a better room.' Per the primer, this is:", opts:["True — glazing area is the only lever that matters", "False — ADF depends on four levers, and more glass alone can raise heat and glare without giving the best result", "True, but only for south-facing rooms", "False, because glazing never affects ADF"], a:1, why:"ADF depends on window area, transmittance, angle of visible sky and reflectance together — glazing alone isn't the whole story, and more glass also raises heat gain and glare risk."},
    {q:"Which of these is NOT one of the four ADF levers named in the primer?", opts:["Window area", "Interior surface reflectance", "Glazing transmittance", "Roof colour"], a:3, why:"The four levers are window area, glazing transmittance, angle of visible sky, and interior reflectance — roof colour is not one of them."},
    {q:"A healthy ADF range is:", opts:["0.5–1%", "3–6%", "10–15%", "20–25%"], a:1, why:"A healthy Average Daylight Factor sits between 3% and 6%."}
  ],
  ch11:[
    {q:"Natural ventilation is defined as:", opts:["Using mechanical fans to move air", "Using the laws of physics to drive airflow between outside and inside", "Sealing a building completely", "Using only air conditioning"], a:1, why:"Natural ventilation uses the laws of physics (pressure and buoyancy) to move air, not mechanical means."},
    {q:"'Ventilation is only about thermal comfort.' Per the primer, this is:", opts:["True — comfort is the only reason to ventilate", "False — ventilation also delivers fresh air, removes stale air, and supports indoor air quality/health", "True, but only in hot climates", "False, because ventilation has no effect on air quality"], a:1, why:"Ventilation cuts energy use, removes stale air, supports IAQ and health, and connects occupants to the outdoors — not comfort alone."},
    {q:"Wind-driven (pressure-induced) ventilation includes:", opts:["Only the stack effect", "Single-sided and cross ventilation", "Only mechanical fans", "Only roof monitors"], a:1, why:"Pressure-induced (wind-driven) ventilation covers single-sided and cross ventilation; the stack effect is temperature-induced."},
    {q:"Buoyancy-driven (stack) ventilation needs:", opts:["Strong wind at all times", "No wind — it relies on a temperature difference making warm air rise and escape high while cool air is drawn in low", "A completely sealed building", "Artificial mechanical cooling"], a:1, why:"The stack effect works from temperature difference alone, with no wind required — warm air rises and escapes high, drawing cool air in low."},
    {q:"ACH measures:", opts:["The number of times a room's air volume is completely replaced each hour", "The temperature of the air", "The colour of the air", "The cost of ventilation"], a:0, why:"ACH (air change rate) is the number of times a room's full volume of air is replaced every hour."}
  ]
},

/* ---------- Weekly retrieval starters: 5 Qs, self-scored, keyed by week ---------- */
starters:{
  w2:[
    {cov:"rec1", covLabel:"last week", q:"In the Week 1 sealed-building exercise, name at least one of the things you had to control to survive.", model:"Any of: oxygen, CO2, temperature, water, food, energy, waste."},
    {cov:"rec1", covLabel:"last week", q:"In one sentence, what did the sealed-building exercise teach about environmental architecture?", model:"It showed that a building is essentially a life-support system — environmental architecture is a designed built environment that protects human comfort and health, just like the resources we had to control to survive."},
    {cov:"rec1", covLabel:"last week", q:"The built environment's relationship to nature is best described using which word from Week 1 — and why?", model:"Controller — it can be a good controller (e.g. blocking excessive heat) or a bad one (e.g. also blocking the view); environmental design is finding that balance."},
    {cov:"rec1", covLabel:"last week", q:"Name two of the course's four pillars.", model:"Any two of: Life between buildings (natural forces), Nature protection (biodiversity), Comfort & human-nature relationship (ventilation/daylight/views), Building physics (calculating the forces)."},
    {cov:"rec1", covLabel:"last week", q:"Give one example of a design decision that is not environmentally neutral, and explain why in one line.", model:"Any concrete example that ties a specific design decision to a real environmental consequence, e.g. 'a large west window increases afternoon heat gain and forces more cooling energy.'"}
  ],
  w3:[
    {cov:"rec1", covLabel:"last week", q:"The concept equation is Design Intention + ___ + Spatial Strategy. What goes in the blank?", model:"Environmental Force."},
    {cov:"rec1", covLabel:"last week", q:"Why does 'my building is wavy' fail as a design concept statement?", model:"It's just an adjective describing form — no environmental force and no spatial strategy are named, so it isn't a concept."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"True or false, with one line of reasoning: environmental architecture only cares about human comfort, not the natural environment.", model:"False — environmental architecture also cares for the natural environment; in nature, resources regulate themselves, and good design should work with those cycles."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"Name one of the four pillars of the course.", model:"Any of: Life between buildings, Nature protection, Comfort & human-nature relationship, Building physics."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"A building blocks 100% of direct summer sun on its west window but also fully blocks the sea view. Using Week 1's framework, is this good or bad design, and why?", model:"Partial success — blocking excess heat is good control, but fully blocking the view is bad control; environmental design is finding the balance, not maximising one side."}
  ],
  w4:[
    {cov:"rec1", covLabel:"last week", q:"A roof garden using randomly chosen ornamental plants, picked purely for looks, is best described as ___. Why?", model:"Greening — species were chosen for visual effect, not because they perform a specific environmental job."},
    {cov:"rec1", covLabel:"last week", q:"Name one environmental 'job' a living system can do for a building, per Session 3.", model:"Any of: thermal protection, noise & pollution protection, microclimate regulation, habitat restoration/connectivity, UHI & stormwater management."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"'My building teaches people about the environment' fails as a concept statement for the same reason as 'my building is wavy.' Why?", model:"It's still just an intention with no named environmental force and no spatial strategy — a concept needs all three parts of the equation."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"Give one example of an environmental force that could be man-made (not natural).", model:"E.g. traffic noise from a road, or an adjacent building blocking a view — any man-made force works."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"A lecture claims 'this building is fully green because it has solar panels.' What is this argument missing, using Week 1's framing?", model:"It treats 'green' as a single bolt-on feature rather than a whole life-support system — it ignores the building's full relationship with comfort, view, water, waste and the natural environment."}
  ],
  w5:[
    {cov:"rec1", covLabel:"last week", q:"How many stakeholder perspectives argue the biodiversity motion in the Week 4 debate? Name them if you can.", model:"Four — Developers, Designers, Environmentalists, and the Financial sector."},
    {cov:"rec1", covLabel:"last week", q:"What three ingredients make an argument strong, per Week 4?", model:"A claim + evidence + anticipating the counterargument."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"Biodiversity design starts from which question (not 'what looks nice')?", model:"'What environmental jobs need doing, and can living systems do them?'"},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"In one line, what is Urban Heat Island (UHI)?", model:"Urban materials (pavement, roofs, walls) store heat during the day and release it back after sunset, keeping cities hotter at night."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"A hospital wing needs privacy from a busy road but also year-round daylight. Write a one-sentence concept statement for it (Intention + Force + Strategy).", model:"Any answer naming an intention (e.g. calm, private healing spaces), a force (road noise/visibility), and a strategy (e.g. an angled facade with high clerestory glazing that screens the road view while admitting daylight) — graded on all three parts being present, not exact wording."}
  ],
  /* Verbatim from Dr. Gomaa's Assignments & Assessment Pack, §1.2 "Sample Starter — Week 6 (covers W5, W4, W2-3)" */
  w6:[
    {cov:"rec1", covLabel:"last week", q:"On the equinox at solar noon in Alexandria (lat ~31°N), is the sun due south, due east, or overhead? Sketch the approximate altitude angle.", model:"Due south — not overhead. Reading the class sun-path diagram, the equinox line sits below the summer-solstice line at every hour including noon, so the noon altitude is high but short of overhead; the sun tracks the southern sky at this latitude."},
    {cov:"rec1", covLabel:"last week", q:"Which day has the longest daytime hours in Egypt, and what is the name of that day?", model:"21 June — the summer solstice — has the longest daytime hours of the year."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"Give one argument a DEVELOPER used against mandatory biodiversity requirements, and the strongest one-line rebuttal from the ENVIRONMENTALIST side.", model:"Any reasonable pairing works, e.g. Developer: mandatory biodiversity requirements add construction cost and reduce sellable/rentable area, hurting project feasibility. Environmentalist rebuttal: the unpriced costs of losing urban biodiversity (heat, poor air quality, lost resilience) are paid later by the same city and its residents — full lifecycle cost, not just up-front budget, is the fair comparison."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"A roof garden of randomly chosen ornamental species: biodiversity design or greening? Justify in one sentence.", model:"Greening — the species were chosen mainly for visual/feel-good effect, not because they were selected to perform a specific environmental job."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"Write a one-sentence concept statement for a library on a site with strong western sun and a quiet park to the north, using the equation (Intention + Force + Strategy).", model:"Any answer naming an intention (e.g. a calm, comfortable reading environment), a force (strong western sun / quiet northern park), and a strategy (e.g. a buffered, minimally-glazed west facade with the main reading room opening north to the park) — graded on all three parts being present."}
  ],
  w7:[
    {cov:"rec1", covLabel:"last week", q:"A floor plate is rotated 90° on the same site, same materials. Per Week 6, what happens to its cooling energy need, and why?", model:"It changes — often substantially. Even though the floor area and materials are identical, rotation changes which facades catch high summer sun; an east-west long axis exposes large easy-to-shade north/south faces, while a north-south long axis exposes large hard-to-shade east/west faces."},
    {cov:"rec1", covLabel:"last week", q:"In one line, name the zonal-orientation move for placing heat-tolerant service spaces (stairs, stores) on a hot climate site.", model:"Bank them on the hottest exposure (typically west) as a thermal buffer, shielding more sensitive occupied spaces beyond them."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"Which statement about the equinox sun path is correct, per Week 5's sun-path diagram?", model:"The equinox line sits below the summer-solstice line at every hour, including noon — the equinox sun never climbs as high as the summer solstice sun; equinox simply means day and night are equal in length."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"At 4pm near the summer solstice in Alexandria, which facade of a north–south long-axis building catches the sun hardest, and why?", model:"The west facade (or west end) — by 4pm the sun is low in the sky and has swung round toward the west (low altitude, westward azimuth), striking west-facing glazing almost horizontally."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"Write a one-line design-concept statement (Intention + Force + Strategy) for a small office responding to Week 6's hot-climate orientation rule.", model:"Any answer naming an intention (e.g. comfortable, low-energy offices), a force (strong summer sun / welcome winter sun), and a strategy tied to orientation (e.g. an east-west long axis with shaded south glazing and minimal west openings) — graded on all three parts being present."}
  ],
  w9:[
    {cov:"rec1", covLabel:"last week", q:"Per Week 7, which statement about fixing a failing OTTV is correct?", model:"Reducing WWR and improving the glazing's solar control (lower SHGC, external shading) are usually the highest-leverage fixes — not thickening the opaque wall — because glass conducts and gains heat far faster than wall."},
    {cov:"rec1", covLabel:"last week", q:"Two buildings enclose the same volume; Building A is a compact cube, Building B is a thin slab. Which has the higher SA/V, and what does that mean for heat exchange?", model:"Building B (the thin slab) has the higher SA/V — more external skin per unit volume, so it exchanges more heat with the outside than the compact cube."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"Which statement matches Week 6's hot-climate orientation rule?", model:"Reject as much summer solar radiation as possible while admitting a controlled amount of winter sun — not block all sun year-round, and not admit maximum sun year-round."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"In one line, why does an east–west long-axis building generally outperform a north–south long-axis one in a hot climate?", model:"Its long faces (north/south) are easy to shade because the sun is high there; its short faces (east/west) — hard to shade because the sun is low and side-on — are minimised."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"A west-facing facade is overheating. Propose ONE biodiversity-based (Week 3) intervention that could help, and name which of the five environmental jobs it performs.", model:"E.g. a planted vertical screen or tree canopy on the west facade performing thermal protection (shading solar gain) — any answer naming a living-systems strategy and one of the five jobs (thermal protection, noise/pollution protection, microclimate regulation, habitat restoration/connectivity, UHI/stormwater management) is accepted."}
  ],
  w10:[
    {cov:"rec1", covLabel:"last week", q:"Which statement is correct, per Week 9?", model:"Each facade needs a device matched to its own solar angles — a west facade typically needs vertical fins, not a horizontal overhang; a north facade does NOT need the same shading as a west facade."},
    {cov:"rec1", covLabel:"last week", q:"A 2 m tall south window needs shading when the solar altitude is 60°. Give the projection formula and the approximate depth.", model:"P = H / tan(altitude) = 2 / tan(60°) ≈ 2 / 1.73 ≈ 1.15 m."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"Which statement about OTTV is correct, per Week 7?", model:"Glazing usually dominates OTTV because its U-value is far higher than the wall's and it admits solar gain directly — the roof can also contribute a lot due to its large area, but thickening the opaque wall is rarely the best fix."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"A wall is 30 m² with WWR 0.4. What is the glazing area and the opaque wall area?", model:"Glazing area = 30 × 0.4 = 12 m². Opaque wall area = 30 − 12 = 18 m²."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"Using Week 5's sun-path idea, explain in one line why a west-facing window is the classic overheating problem even though a south window gets more overhead sun exposure at noon.", model:"At solar noon the south sun is high and easy to shade with a modest overhang; in late afternoon the west sun is low and shines almost horizontally under any overhang, straight onto west glass — while air temperatures are already at their daily peak."}
  ],
  w11:[
    {cov:"rec1", covLabel:"last week", q:"ADF of a room is 1.8%. Is this within the healthy range? If not, name the two variables in the ADF formula you would change first and why.", model:"1.8% is below the healthy 3–6% band, so the room is under-lit. The two easiest-to-change levers are usually window area (W) and interior surface reflectance (R): increasing W directly raises light entering, and raising R (lighter interior finishes) boosts ADF via the (1−R²) term without adding extra glazing or solar heat gain."},
    {cov:"rec1", covLabel:"last week", q:"What is the difference between daylight and sunlight, and which one do we design work-lighting around?", model:"Sunlight is a focused, orientation-dependent beam of light and heat present only on clear days, creating bright/dark patches; daylight (skylight) is the diffuse, even light from the whole sky, present on clear and overcast days alike. Work-lighting is designed around daylight (ADF), not direct sunlight."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"An east window receives sun at altitude 70° and azimuth 90° at 9am in summer. Horizontal overhang or vertical louvers — which matters more here? One line of reasoning.", model:"A horizontal overhang matters more here: altitude 70° is high, so a shallow overhang can intercept the ray, and azimuth 90° (due east) is directly on-axis with the east window's own facing — little side-swing to demand vertical fins."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"Without calculating, rank for heat gain: 10 m² west glazing (U=5.0), 42 m² north wall (U=0.3), 96 m² roof (U=0.54). Reasoning in one line each.", model:"Roof — largest area (96 m²) plus near-constant, close-to-overhead sun, usually dominates despite a middling U-value. West glazing — small area but U=5.0 (roughly 10× the wall's) plus direct solar gain makes it a close second. North wall — lowest U-value and almost no direct sun at this latitude, contributes least."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"In the OTTV exercise, your group's hypothesis was wrong about which surface dominated. Why is the roof often underestimated?", model:"Students tend to focus on glazing because it 'looks' leaky (high U-value, visible sun), but the roof's much larger area and constant, nearly overhead solar exposure all day mean its total contribution is often larger than intuition suggests — area is easy to underweight against a dramatic U-value difference."}
  ],
  w12:[
    {cov:"rec1", covLabel:"last week", q:"Which statement is correct, per Week 10?", model:"ADF depends on four levers together (window area, transmittance, angle of visible sky, reflectance) — more glass alone can raise heat gain and glare without giving the best daylight result; 'more glass = more daylight = better' is a misconception."},
    {cov:"rec1", covLabel:"last week", q:"A room's ADF comes out at 2.1%. Name two of the four ADF levers you could change first, and why.", model:"Any two of: window area (more glazing raises light directly), glazing transmittance (higher T lets more light through), angle of visible sky (less/lighter-coloured obstruction), interior reflectance (lighter finishes bounce more light via the (1−R²) term) — reflectance and angle of visible sky are usually the cheapest first moves since they add no extra glazing or solar heat gain."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"Which device is best matched to a west-facing window, per Week 9?", model:"Vertical louvers/fins — the west sun is low and side-on in the afternoon, so a horizontal overhang would let it straight through."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"In one line, why does a shading device's required projection grow deeper as solar altitude drops?", model:"Because projection P = H/tan(altitude); as altitude falls, tan(altitude) falls, so the required depth P grows — a low sun demands an impractically deep horizontal device, which is why low-altitude orientations use vertical fins instead."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"Write a one-line concept statement (Intention + Force + Strategy) that combines a daylight need (Week 10) with a shading need (Week 9) for a west-facing classroom.", model:"Any answer naming an intention (e.g. glare-free daylit classroom), a force (harsh low west afternoon sun threatening both heat and glare), and a strategy (e.g. vertical fins plus a light-shelf/high-reflectance interior to hit healthy ADF without direct west glare) — graded on all three parts being present."}
  ],
  w13:[
    {cov:"rec1", covLabel:"last week", q:"Which statement is correct about natural ventilation, per Weeks 11–12?", model:"Ventilation also delivers fresh air, removes stale air, and supports Indoor Air Quality (IAQ) and health — it isn't only about thermal comfort, and cross ventilation and the stack effect are two distinct mechanisms (wind-driven vs. buoyancy-driven)."},
    {cov:"rec1", covLabel:"last week", q:"A room has an airflow rate Q = 2 m³/s and a volume of 150 m³. Calculate the ACH.", model:"ACH = (Q × 3600) / V = (2 × 3600) / 150 = 7200 / 150 = 48 ACH."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"Which is a healthy ADF range, per Week 10?", model:"3–6%."},
    {cov:"rec2", covLabel:"2–3 weeks ago", q:"In one line, why does painting an external obstruction white help daylight without adding any glazing?", model:"It raises the effective angle of visible sky (roughly +6°) and boosts reflected light bouncing into the window, raising ADF via both the θ term and general reflected light — with zero extra window area or solar heat gain."},
    {cov:"rec3", covLabel:"4+ weeks ago", q:"Your project's west facade must satisfy OTTV (Week 7), shading (Week 9) and ventilation (Weeks 11–12) at the same time. Name one design conflict between two of these systems and how you would resolve it.", model:"E.g. a large west opening helps cross ventilation but raises west OTTV and needs deep shading; resolve with a moderate, shaded, operable opening (vertical louvers/fins sized to the low west sun) sized for effective airflow rather than maximum glazing — any answer naming a genuine conflict between two named systems and a concrete resolution is accepted."}
  ]
},

/* ---------- Weekly practice sets: 6 problems, 4 online + 2 handwritten ---------- */
sets:{
  w2:{ meta:"Concept-equation practice + force identification · 6 problems · ~70 min", problems:[
    {n:1, kind:"current topic", type:"mcq",
      q:"A site brief reads: 'Special Building, with a Park directly north and three Neighbor buildings on the other sides; a strong prevailing Wind from the north.' Which of these is the environmental FORCE in this scenario?",
      opts:["The Park","The Neighbor buildings","The prevailing Wind","The Special Building"], correct:2,
      solution:"The force is the condition the design must respond to — here, the prevailing north wind. The Park and Neighbors are site context/constraints; the wind is what actually drives an intention + strategy response (e.g. openings that channel or block it)."},
    {n:2, kind:"current topic", type:"short",
      q:"Identify the force: 'Due to cool northern wind, the building has a V-shape with large openings connecting north and south.' What environmental force drove this design?",
      accept:["wind","cool wind","northern wind","cool north wind","north wind","the wind","cool northern wind"],
      solution:"The force named directly in the statement is the cool northern wind — the V-shape and connecting openings are the spatial strategy responding to it."},
    {n:3, kind:"current topic", type:"mcq",
      q:"Which of these is a genuine design CONCEPT, not just a description?",
      opts:["My building is modern.","My building is wavy.","Because the site is battered by hot afternoon sun from the west, the building turns a solid service core to the west and opens shaded glazing to the cooler north.","My building teaches people about the environment."], correct:2,
      solution:"Only the third option names an environmental force (hot afternoon west sun) AND a spatial strategy that responds to it (solid west core, shaded north glazing) in service of an intention. The others are adjectives or vague ambitions with no force and no strategy."},
    {n:4, kind:"current topic", type:"handwritten",
      q:"Write a full concept statement (Intention + Force + Strategy) for a small library on a site with strong western afternoon sun and a quiet park to the north. Then write one line justifying each of the three parts.",
      rubric:{setup:"Force (western sun) and site condition (quiet north park) correctly identified", execution:"All three equation parts present: intention, force, strategy", interpretation:"Statement is testable — names a real spatial move, not just an adjective"}},
    {n:5, kind:"review W1", type:"mcq",
      q:"Per Week 1, environmental architecture is best defined as:",
      opts:["A style choice for the façade","A designed built-environment that protects human comfort and health","A purely decorative exercise","A way to cut construction costs"], correct:1,
      solution:"This is the Week 1 definition directly: environmental architecture is a designed built-environment that protects human comfort and health, and also cares for the natural environment."},
    {n:6, kind:"review W1", type:"handwritten",
      q:"Sketch and briefly explain (5 lines max) one design change you would make to a building you know, to improve how it controls heat, view, or air — using Week 1's 'good vs bad controller' framework.",
      rubric:{setup:"A specific real building/element is identified", execution:"The change is described as a concrete design move, not a vague wish", interpretation:"Explanation connects the change to the good/bad controller balance from Week 1"}}
  ]},
  w3:{ meta:"Biodiversity jobs + greening judgment · 6 problems · ~70 min", problems:[
    {n:1, kind:"current topic", type:"mcq",
      q:"New York's Central Park is presented in Session 3 as an example of biodiversity performing which job?",
      opts:["Thermal protection","Regulation of microclimate","Protection from noise and pollution","Habitat restoration/connectivity"], correct:1,
      solution:"Central Park is the class example for microclimate regulation — a large green space that measurably cools its surrounding urban area."},
    {n:2, kind:"current topic", type:"mcq",
      q:"A rooftop planted only with imported ornamental flowers, chosen for a magazine photoshoot with no thought to climate or wildlife, is:",
      opts:["Biodiversity design","Greening","A UHI mitigation strategy","Habitat restoration"], correct:1,
      solution:"Species choice was purely visual, not tied to any environmental job — that is greening, not biodiversity design."},
    {n:3, kind:"current topic", type:"short",
      q:"Name the environmental phenomenon where urban materials store daytime heat and release it back into the air after sunset.",
      accept:["urban heat island","uhi","urban heat island effect","urban heat island (uhi)"],
      solution:"Urban Heat Island (UHI): pavement, roofs and walls absorb heat all day and eject it back after sunset, keeping cities measurably hotter at night than surrounding areas."},
    {n:4, kind:"current topic", type:"handwritten",
      q:"Your site has a busy road with heavy traffic noise on one side. Choose ONE of the five environmental jobs living systems can do and explain, in 4–5 lines, how you would use vegetation to perform that specific job here — name the job, the strategy, and why it fits this site.",
      rubric:{setup:"A specific job from the list of five is named", execution:"A concrete planting/vegetation strategy is described, not just 'add trees'", interpretation:"Explanation ties the strategy back to why it suits a noisy-road site"}},
    {n:5, kind:"review W2", type:"mcq",
      q:"Which of these is a genuine design concept, not just a description?",
      opts:["My building is bold.","My building is green.","Due to a noisy road to the east, the building turns a solid, buffered wall to the east and opens its main glazing to a quiet west courtyard.","My building is inspired by nature."], correct:2,
      solution:"Only the third statement names a force (road noise) and a spatial strategy (buffered east wall, glazing onto a quiet courtyard) — the rest are adjectives or vague ambitions."},
    {n:6, kind:"review W2", type:"handwritten",
      q:"Using the concept equation, write a full concept statement for a school on a site with strong western sun and a busy eastern road. Submit with your reasoning for intention, force and strategy.",
      rubric:{setup:"Both site forces (western sun, eastern road noise) are correctly identified", execution:"Equation applied correctly — all three parts present", interpretation:"Statement is testable — names a real spatial strategy, not just an adjective"}}
  ]},
  w5:{ meta:"Sun-path diagram reading + solstice/equinox facts · 6 problems · ~75 min", problems:[
    {n:1, kind:"current topic", type:"mcq",
      q:"Using the class sun-path diagram for Alexandria, at 4pm near the summer solstice, where is the sun and which facade of a north–south long-axis building does it strike hardest?",
      opts:["High overhead, striking the roof","Low in the sky toward the west, striking the west facade","Low in the sky toward the east, striking the east facade","Below the horizon — no sun at 4pm"], correct:1,
      solution:"Read the summer-solstice line at the 4pm hour mark: the altitude is low and the azimuth has swung well round toward the west. On a north–south long-axis building, the short west end and any west glazing is what that low, westward ray strikes."},
    {n:2, kind:"current topic", type:"mcq",
      q:"On the summer-solstice line of the sun-path diagram, compare solar noon with 7am. At solar noon the sun is _____, and at 7am it is _____.",
      opts:["High overhead / also high overhead","High, near due south / low, near due east","Low, near due south / high, near due east","Low, near due west / low, near due east"], correct:1,
      solution:"At noon the summer-solstice curve is at its highest point of the day, near due south. At 7am the curve sits low, close to the horizon, near due east — where the sun rises in summer."},
    {n:3, kind:"current topic", type:"mcq",
      q:"It's 21 March in Alexandria. Which statement correctly compares daytime length and the noon sun's altitude with the summer solstice?",
      opts:["Equal day and night; noon sun is lower in the sky than at the summer solstice","Equal day and night; noon sun is higher in the sky than at the summer solstice","Longest day of the year; noon sun is at its highest","Shortest day of the year; noon sun is at its lowest"], correct:0,
      solution:"21 March is the equinox — day equals night. On the sun-path diagram, the equinox line sits below the summer-solstice line at every hour including noon, because the sun hasn't yet climbed to its highest summer position."},
    {n:4, kind:"current topic", type:"handwritten",
      q:"Draw the sun's location at 10am, 12pm and 4pm at equinox on the class sun-path diagram, and identify which surfaces of the given building are hit at each time.",
      rubric:{setup:"All three times correctly located on the diagram", execution:"Sun position and ray drawn accurately for each time", interpretation:"Correct facade(s) identified as struck, with reasoning"}},
    {n:5, kind:"review W3", type:"mcq",
      q:"Which of these is one of the five environmental jobs living systems can perform, per Session 3?",
      opts:["Aesthetic branding","Regulation of microclimate","Reducing construction cost","Increasing floor area"], correct:1,
      solution:"Regulation of microclimate is one of the five jobs (alongside thermal protection, noise/pollution protection, habitat restoration/connectivity, and UHI/stormwater management)."},
    {n:6, kind:"review W2", type:"handwritten",
      q:"Write a full concept statement (Intention + Force + Strategy) for a beach-front café with strong afternoon western sun and a peaceful eastern viewing deck.",
      rubric:{setup:"Both forces (western sun, eastern outlook) correctly identified", execution:"All three equation parts present", interpretation:"Statement names a real, testable spatial strategy"}}
  ]},
  w6:{ meta:"Orientation reasoning + zonal placement · 6 problems · ~70 min", problems:[
    {n:1, kind:"current topic", type:"mcq",
      q:"An Alexandria office block has a fixed floor area. Which long-axis orientation, per Week 6's hot-climate rule, generally costs the least cooling energy?",
      opts:["North–south long axis (large east/west faces)","East–west long axis (large north/south faces)","Both cost exactly the same","It only depends on the roof colour"], correct:1,
      solution:"An east-west long axis gives large north and south faces — easy to shade because the sun is high there — and minimises the small, hard-to-shade east and west faces, where the sun is low and side-on. The north-south option flips this, exposing large east/west walls to harsh low-angle sun."},
    {n:2, kind:"current topic", type:"mcq",
      q:"Two buildings have identical floor plates, materials and floor area — only their rotation on the site differs. Per Week 6, which statement is correct?",
      opts:["Their cooling energy needs will be identical, since the materials and area are unchanged","Their cooling energy needs can differ substantially, because rotation changes which facades face the sun","Rotation only matters if the floor area also changes","Orientation only affects daylight, never cooling energy"], correct:1,
      solution:"Orientation is a free move precisely because it changes performance at zero material cost — rotating the same floor plate changes which facades catch high summer sun and which stay shaded, directly changing cooling energy demand."},
    {n:3, kind:"current topic", type:"mcq",
      q:"For a hot-climate office, where should zonal orientation place heat-tolerant service spaces (stairs, stores, toilets) relative to sensitive occupied spaces?",
      opts:["On the hottest, most sun-struck side, as a thermal buffer protecting the occupied spaces","On the coolest side, so they stay comfortable too","Distributed randomly around the building","Always in the basement regardless of facade exposure"], correct:0,
      solution:"Zonal orientation banks less-sensitive rooms (stairs, stores, services) on the hot side — typically west — so they absorb the worst solar exposure and shield the more sensitive occupied spaces beyond them, at no extra material cost."},
    {n:4, kind:"current topic", type:"handwritten",
      q:"Design the zonal orientation for a 10,000 m² office building (70% offices, 30% services) on a site with strong western afternoon sun and a pleasant northern view. State which zone goes where and why, and sketch a simple massing diagram.",
      rubric:{setup:"Site forces (west sun, north view) correctly identified", execution:"Services zoned to the hot west side as a buffer; offices zoned toward the north/shaded side for stable daylight and views", interpretation:"Reasoning ties the zonal placement explicitly to the hot-climate rule and to the site's specific forces"}},
    {n:5, kind:"review W5", type:"mcq",
      q:"Using the class sun-path diagram, at 4pm near the summer solstice in Alexandria, the sun sits:",
      opts:["High overhead, striking the roof","Low in the sky toward the west, striking west-facing surfaces hardest","Low in the sky toward the east","Below the horizon"], correct:1,
      solution:"By 4pm near the summer solstice the sun has dropped to a low altitude and swung round to a westward azimuth — this is exactly why west-facing surfaces take the worst late-afternoon solar punishment."},
    {n:6, kind:"review W2", type:"handwritten",
      q:"Write a full concept statement (Intention + Force + Strategy) for the Week 6 office building, incorporating its orientation decision from Problem 4.",
      rubric:{setup:"Force (western sun / site conditions) correctly named", execution:"All three equation parts present: intention, force, strategy — strategy references the orientation/zoning decision", interpretation:"Statement is testable — names a real spatial move tied to the orientation choice, not just an adjective"}}
  ]},
  w7:{ meta:"OTTV surface-by-surface + SA/V ranking · 6 problems · ~80 min", problems:[
    {n:1, kind:"current topic", type:"mcq",
      q:"Without calculating, for the in-class case-study building (N/S walls 42 m² WWR 0.3, E/W walls 28 m² WWR 0.3, roof 96 m² WWR 0; wall U=1.68, glazing U=5.0, roof U=0.54), which surface is most likely to dominate total heat gain?",
      opts:["The north wall, because it is the largest of the vertical walls","The roof, because of its large area and near-constant solar exposure, despite a mid-range U-value","The east wall, because mornings are always hottest","It's impossible to predict without a full calculation"], correct:1,
      solution:"The roof's 96 m² area (more than double any wall) combined with near-continuous, close-to-overhead solar exposure usually makes it the single largest contributor, even though its U-value (0.54) is actually the lowest of the three materials — area and solar exposure often outweigh a good U-value."},
    {n:2, kind:"current topic", type:"short",
      q:"What is the glazing area of the west wall (28 m² total, WWR 0.3)?",
      accept:["8.4","8.4 m2","8.4m2","8.4 m²","8.4 sqm","8.4 sq m"],
      solution:"Glazing area = 28 × 0.3 = 8.4 m² (leaving 19.6 m² of opaque wall)."},
    {n:3, kind:"current topic", type:"mcq",
      q:"Three buildings each enclose the same 1000 m³ volume: a compact cube, a thin elongated slab, and a circular-plan tower. Rank them from LOWEST to HIGHEST surface-area-to-volume (SA/V) ratio.",
      opts:["Slab, Cube, Circular tower","Circular tower, Cube, Slab","Cube, Circular tower, Slab","Slab, Circular tower, Cube"], correct:1,
      solution:"For a fixed volume, the circular tower is the most compact (lowest SA/V), the cube is next most compact, and the thin elongated slab has by far the most external skin per unit volume (highest SA/V) — more surface means more heat exchange, but also more daylight/view/ventilation opportunity."},
    {n:4, kind:"current topic", type:"handwritten",
      q:"Hand-calculate OTTV for the north wall of the case-study building (42 m², WWR 0.3, wall U=1.68, glazing U=5.0) using Q = (Aw·Uwall·ΔT) + (Ag·Uglass·ΔT) + (Ag·SHGC·SC·Isol). Assume ΔT = 8°C and a solar-gain term of 0 for the north wall (no direct sun most of the year at this latitude). Show your working and interpret the result.",
      rubric:{setup:"Glazing area (12.6 m²) and opaque wall area (29.4 m²) correctly split from the 42 m² total at WWR 0.3", execution:"Conduction terms correctly computed: Aw·Uwall·ΔT = 29.4×1.68×8 ≈ 395 W; Ag·Uglass·ΔT = 12.6×5.0×8 = 504 W; solar term = 0", interpretation:"Total Qnorth ≈ 899 W; despite zero solar gain the glazing conduction term already exceeds the wall's, reinforcing why glazing dominates even on a low-sun facade"}},
    {n:5, kind:"review W6", type:"mcq",
      q:"Per Week 6, for a hot-climate mass, the orientation rule is to:",
      opts:["Admit maximum sun in every season for daylight","Reject as much summer solar radiation as possible while admitting a controlled amount in winter","Block all sun in every season, including winter","Ignore solar angles and design only for wind"], correct:1,
      solution:"The hot-climate orientation rule: reject summer radiation, admit a controlled amount of welcome winter sun — this is the seasonal asymmetry behind the E-W long-axis strategy."},
    {n:6, kind:"review W6", type:"handwritten",
      q:"Sketch and briefly justify (5 lines max) the zonal orientation you would choose for a hot-climate office with strong western sun, applying Week 6's thermal-buffer idea.",
      rubric:{setup:"West sun correctly identified as the dominant threat", execution:"Services/less-sensitive spaces zoned to the west as a buffer; occupied spaces zoned elsewhere", interpretation:"Justification ties the zoning explicitly to Week 6's thermal-buffer / hot-climate rule"}}
  ]},
  w9:{ meta:"Shading device selection & sizing · 6 problems · ~75 min", problems:[
    {n:1, kind:"current topic", type:"mcq",
      q:"A west-facing window overheats every afternoon. Per Week 9, which device is the right first choice?",
      opts:["A horizontal overhang, since overhangs work on every facade","Vertical louvers/fins, because the afternoon west sun is low in altitude and side-on in azimuth","No device is needed on west facades","A skylight, to redirect the sun upward"], correct:1,
      solution:"Low, side-on afternoon sun on a west facade slips straight under a horizontal overhang. Vertical fins, sized to the azimuth swing, are the correct first move — a horizontal device only works well where the sun stays high, typically south."},
    {n:2, kind:"current topic", type:"mcq",
      q:"Which pairing of orientation and device is correct at this latitude, per Week 9?",
      opts:["South: vertical louvers · West: horizontal overhang","South: horizontal overhang · West: vertical louvers/movable screen","North: deep horizontal overhang · South: no device needed","East and West: no shading ever required"], correct:1,
      solution:"South sun stays relatively high, so a horizontal overhang or louvres work well there. West (and east) sun is low and side-on, so vertical fins or movable screens are needed — horizontal shelves cannot block near-horizontal rays."},
    {n:3, kind:"current topic", type:"short",
      q:"Design the projection depth (m) to fully shade a 2 m tall east window when the solar altitude is 70° (use P = H/tan(altitude)).",
      accept:["0.73","0.73 m","0.73m","~0.73 m","0.7 m","0.73 metres"],
      solution:"P = H/tan(altitude) = 2/tan(70°) = 2/2.747 ≈ 0.73 m — a fairly shallow overhang, because the sun is high."},
    {n:4, kind:"current topic", type:"handwritten",
      q:"Design the shading device to fully shade a 2×2 m west window when the solar elevation is 40° and the azimuth is 200°. Sketch the plan and section, and give the horizontal projection depth.",
      rubric:{setup:"Correctly identifies that altitude 40° is low, requiring a deep horizontal projection, and azimuth 200° is well off the west normal, requiring a vertical/fin component too", execution:"Projection computed: P = H/tan(40°) = 2/0.839 ≈ 2.38 m, and a vertical fin sized against the azimuth offset sketched", interpretation:"Recognises that the deep horizontal-only device is impractical alone, and that a combined (egg-crate style) or movable device is the realistic solution"}},
    {n:5, kind:"review W7", type:"mcq",
      q:"Per Week 7, which surface property usually makes glazing the highest-leverage lever for reducing OTTV?",
      opts:["Glazing typically has a much higher U-value than wall, and also admits direct solar gain","Glazing has zero U-value","Glazing never affects OTTV","Glazing only matters on north facades"], correct:0,
      solution:"Glazing conducts heat several times faster than an insulated wall (higher U-value) and additionally admits solar gain directly — a double effect that makes WWR and glazing quality the biggest levers on OTTV."},
    {n:6, kind:"review W7", type:"handwritten",
      q:"For the Week 7 case-study south wall (42 m², WWR 0.3, wall U=1.68, glazing U=5.0), compute just the conduction terms (Aw·Uwall·ΔT and Ag·Uglass·ΔT) with ΔT = 8°C. Which term is larger, and by how much?",
      rubric:{setup:"Glazing area (12.6 m²) and wall area (29.4 m²) correctly split", execution:"Aw·Uwall·ΔT = 29.4×1.68×8 ≈ 395 W; Ag·Uglass·ΔT = 12.6×5×8 = 504 W computed correctly", interpretation:"Correctly identifies the glazing conduction term as larger (504 vs 395 W, ≈109 W more) even before adding solar gain"}}
  ]},
  w10:{ meta:"ADF calculations + design levers · 6 problems · ~80 min (adapted from the Assessment Pack sample set)", problems:[
    {n:1, kind:"current topic", type:"short",
      q:"A 8×6×3 m room has a 3 m² window (Tr=0.6), angle of visible sky 30°, and average reflectance 0.5. Using ADF(%) = C×(Aw·θ·Tr)/(As·(1−R²)) with C = 0.85 (standard, as in the calculator), calculate the ADF (%).",
      accept:["0.34","0.34%","~0.34%","0.3%","0.34 percent"],
      solution:"As = floor+ceiling+walls = 48+48+(48+36) = 180 m². ADF = 0.85×(3×30×0.6)/(180×(1−0.5²)) = 0.85×54/135 ≈ 0.34% — well below the healthy 3–6% band, so this room is poorly lit."},
    {n:2, kind:"current topic", type:"mcq",
      q:"For that same room, the neighbour paints their facing wall white. What happens to θ (angle of visible sky) and to ADF?",
      opts:["Both decrease","θ increases by about 6° (per the class rule) and ADF increases proportionally","Only ADF changes; θ stays the same","θ stays the same and ADF decreases"], correct:1,
      solution:"Painting an external obstruction light-coloured is equivalent to increasing the angle of visible sky by about 6°. Since ADF is directly proportional to θ, ADF rises by a similar relative amount — a real but modest gain, since no glazing was added."},
    {n:3, kind:"current topic", type:"mcq",
      q:"Your ADF came out at 2.1%. Which of the four ADF levers is generally the CHEAPEST to change at design stage, since it needs no extra glazing or structural change?",
      opts:["Window area (Aw)","Interior surface reflectance (R) — e.g. lighter paint finishes","Angle of visible sky (θ) — usually fixed by neighbouring buildings","Glazing transmittance (Tr) — requires new glass"], correct:1,
      solution:"Reflectance is the cheapest lever: repainting interior surfaces lighter raises R (and therefore ADF via the (1−R²) term) with no new glazing, no structural change, and no added solar heat gain."},
    {n:4, kind:"review W9", type:"handwritten",
      q:"Size the horizontal overhang to fully shade a 2 m-tall south window at solar altitude 60°. Show the projection formula.",
      rubric:{setup:"Correct formula identified: P = H/tan(altitude)", execution:"P = 2/tan(60°) = 2/1.732 ≈ 1.15 m computed correctly", interpretation:"Notes this is a modest, practical depth because the south sun sits high"}},
    {n:5, kind:"review W7", type:"mcq",
      q:"A wall is 30 m² with WWR 0.4, Uwall 1.7, Uglass 5.0. Which term dominates the conduction contribution to OTTV here, and why?",
      opts:["The wall term, because it has more area","The glazing term, because glazing's U-value (5.0) is much higher than the wall's (1.7) despite its smaller area","They contribute exactly equally","Neither — solar gain alone determines OTTV"], correct:1,
      solution:"Wall area = 18 m² × U 1.7 = 30.6; glazing area = 12 m² × U 5.0 = 60 — the glazing term is roughly double the wall's, dominating even with less than half the area."},
    {n:6, kind:"current topic", type:"handwritten",
      q:"A 10×10×3.6 m room has a 2 m² window (Tr=0.55, R=0.5, θ=25°). Compute the ADF (use C=0.85), then redesign (choose your own variables) to reach ADF = 4% with the smallest possible glazing increase. Show both calculations and justify your choice of lever.",
      rubric:{setup:"Baseline correctly computed: As=344 m², ADF ≈ 0.09% — confirming the room is severely under-lit", execution:"At least one lever combination (reflectance, transmittance, angle of visible sky, and/or a modest window-area increase) is chosen and correctly recalculated to approach ADF ≈ 4%", interpretation:"Justifies the chosen combination as minimising added glazing — e.g. leaning on reflectance/transmittance/θ before enlarging the window, since those levers add no extra solar heat gain"}}
  ]},
  w11:{ meta:"Predict-healthy-ventilation reasoning + review ADF · 6 problems · ~75 min", problems:[
    {n:1, kind:"current topic", type:"mcq",
      q:"A room has openings on only ONE wall. Per Week 11, how deep into the room does single-sided ventilation typically reach, compared to cross ventilation?",
      opts:["As deep as cross ventilation — opening count doesn't matter","Only about 2× the floor-to-ceiling height — much shallower than cross ventilation's ~5×H reach","Single-sided ventilation always reaches the entire room","Single-sided ventilation works only with mechanical fans"], correct:1,
      solution:"Single-sided (one-wall) ventilation reaches roughly 2× the floor-to-ceiling height; cross ventilation, with openings on different pressure zones, reaches about 5×H — much deeper into the plan."},
    {n:2, kind:"current topic", type:"mcq",
      q:"A 12×9 m room (H=3.2 m) has a single 2.5×1.4 m sliding window on one wall and a light breeze of 1.5 m/s. Predict: is this room likely to achieve healthy, even natural ventilation throughout?",
      opts:["Yes — one large window is always enough for the whole room","Only partially — it's single-sided ventilation, reaching about 2×H ≈ 6.4 m from that wall, so the far side of this 9–12 m room is poorly served","No — without cross ventilation, single-sided ventilation never works at all","Yes, because the window area (3.5 m²) alone guarantees healthy ACH everywhere"], correct:1,
      solution:"One openable wall gives single-sided ventilation, reaching only ≈2×H ≈ 6.4 m from the window. In a room 9–12 m across, the far corners stay poorly ventilated — a second opening on an opposite/leeward wall would be needed for effective cross flow."},
    {n:3, kind:"current topic", type:"short",
      q:"For that same window (2.5×1.4 m opening) with wind speed 1.5 m/s, calculate the airflow rate Q = v·A (in m³/s).",
      accept:["5.25","5.25 m3/s","5.25m3/s","5.25 m³/s","5.3 m3/s","5.3"],
      solution:"Q = v·A = 1.5 × 3.5 = 5.25 m³/s (window area = 2.5×1.4 = 3.5 m²)."},
    {n:4, kind:"current topic", type:"handwritten",
      q:"Redesign the room in Problems 2–3 to achieve effective cross ventilation without changing the wind conditions. Sketch the plan changes (opening placement) and explain, in 5 lines max, why your redesign works.",
      rubric:{setup:"Correctly identifies the missing leeward/opposite opening as the core problem", execution:"Sketch shows a second opening on the opposite or an adjacent leeward wall, positioned to draw air across the occupied zone, sized comparably to the inlet", interpretation:"Explanation ties the fix to the ~5×H cross-ventilation reach versus the ~2×H single-sided limit"}},
    {n:5, kind:"review W10", type:"mcq",
      q:"Per Week 10, a room's ADF comes out at 1.2%. This is:",
      opts:["Within the healthy 3–6% range","Below the healthy range — the room is under-lit","Above the healthy range — the room has too much glare","ADF has no defined healthy range"], correct:1,
      solution:"1.2% sits below the healthy 3–6% ADF band, meaning the room is under-lit and will rely heavily on artificial lighting."},
    {n:6, kind:"review W10", type:"handwritten",
      q:"A 8×6×3 m room has a 3 m² window (Tr=0.6), angle of visible sky 30°, average reflectance 0.5. Using C=0.85, compute the ADF and judge whether it's healthy. Show your working.",
      rubric:{setup:"Correct formula written: ADF = C×(Aw·θ·Tr)/(As·(1−R²))", execution:"As=180 m² and ADF≈0.34% correctly computed", interpretation:"Correctly judges the result as well below the healthy 3–6% range"}}
  ]},
  w12:{ meta:"Airflow rate, cross & stack ACH + airflow-path design · 6 problems · ~80 min", problems:[
    {n:1, kind:"current topic", type:"short",
      q:"A 5 m² opening has 3 m/s wind passing through it, into a room of volume 180 m³. Calculate the Air Change Rate (ACH).",
      accept:["300","300 ach","300 ac/h","300 air changes per hour","300.0"],
      solution:"Q = v·A = 3×5 = 15 m³/s. ACH = (Q×3600)/V = (15×3600)/180 = 54000/180 = 300 ACH."},
    {n:2, kind:"current topic", type:"short",
      q:"Using Q = Cd·A·√(2|ΔP|/ρ) with Cd=0.6, A=4 m², ΔP=0.4 Pa, ρ=1.2 kg/m³, calculate the airflow rate Q (m³/s).",
      accept:["1.96","1.96 m3/s","1.96m3/s","1.96 m³/s","2.0 m3/s","2 m3/s","1.95","1.97"],
      solution:"Q = Cd·A·√(2|ΔP|/ρ) = 0.6×4×√(2×0.4/1.2) = 2.4×√0.667 = 2.4×0.816 ≈ 1.96 m³/s."},
    {n:3, kind:"current topic", type:"short",
      q:"Using the stack-effect formula Q = Cd·A·√(2·g·h·(Ti−Te)/(Ti+Te)) with Cd=0.6, A=1.8 m², g=9.81 m/s², h=5 m, Ti=31°C, Te=21°C (use the temperatures directly, as introduced in class), calculate the airflow rate Q (m³/s).",
      accept:["4.69","4.69 m3/s","4.7","4.7 m3/s","4.69m3/s","4.69 m³/s"],
      solution:"Q = 0.6×1.8×√(2×9.81×5×(10/52)) = 1.08×√(98.1×0.1923) = 1.08×√18.87 = 1.08×4.34 ≈ 4.69 m³/s."},
    {n:4, kind:"current topic", type:"handwritten",
      q:"For the room in Problem 1 (5 m² opening, 180 m³ volume) there is suddenly NO wind at all. Redesign the room to still achieve natural ventilation using the stack effect alone. Sketch the plan/section changes and calculate the resulting ACH using reasonable values for h and ΔT that your sketch implies.",
      rubric:{setup:"Correctly identifies buoyancy/stack as the wind-independent backup mechanism, with a high outlet and low inlet", execution:"Sketch shows a tall stack/solar chimney maximising inlet-to-outlet height h; plausible h and ΔT values are chosen and plugged into the stack formula", interpretation:"ACH computed from the chosen values and compared meaningfully against the ACH needed for healthy IAQ/cooling"}},
    {n:5, kind:"review W9", type:"mcq",
      q:"Per Week 9, which shading device is correct for a west-facing window?",
      opts:["Horizontal overhang only, since the sun is always high on west facades","Vertical louvers/fins, because west afternoon sun is low in altitude and side-on in azimuth","No shading device is ever needed on west facades","An egg-crate device is the only option for any facade"], correct:1,
      solution:"West afternoon sun is low in altitude and comes from a wide, side-on azimuth — a horizontal overhang lets it straight through, so vertical fins (or a movable screen) are the correct device."},
    {n:6, kind:"review W9", type:"handwritten",
      q:"Size the shading device to fully shade a 2×2 m east window when the solar elevation is 50° and azimuth is 100°. Sketch and give the horizontal projection depth.",
      rubric:{setup:"Correctly identifies altitude 50° as moderately low, requiring a deeper projection than a high-sun case", execution:"P = H/tan(50°) = 2/1.19 ≈ 1.68 m computed correctly", interpretation:"Notes the device is deeper than a high-sun case, and discusses whether a vertical component is also needed given azimuth 100°"}}
  ]}
},

/* ---------- Opening challenges and exit-ticket transfer questions ---------- */
challenges:{
 "ch1": {
  "title": "The 4-hour survival list",
  "prompt": "Before anything is taught: list every way the building you are sitting in right now keeps you alive for the next 4 hours. What happens if each system stops?"
 },
 "ch2": {
  "title": "The library on a hard site",
  "prompt": "A real site: strong western sun, a quiet park to the north. Write the design concept for a library there in ONE sentence. Defend it."
 },
 "ch3": {
  "title": "The 2M EGP roof garden",
  "prompt": "This roof garden cost 2M EGP. The client asks what it actually DOES. List every measurable job it performs — or admit it is decoration."
 },
 "ch4": {
  "title": "60 seconds in front of parliament",
  "prompt": "Parliament is about to cut mandatory biodiversity requirements to reduce housing costs. You have 60 seconds in front of the committee. What is your single strongest argument?"
 },
 "ch5": {
  "title": "The corniche hotel",
  "prompt": "A hotel is planned for Alexandria's corniche. Which facade gets the worst solar punishment, and at what time of year? Commit to an answer and defend it."
 },
 "ch6": {
  "title": "Same plate, rotated 90°",
  "prompt": "Same floor plate, rotated 90°. One orientation costs the client far more cooling energy. Which one, and why?"
 },
 "ch7": {
  "title": "Predict before you calculate",
  "prompt": "Predict before calculating: for the building data given in class, which surface loses/gains the most heat — walls, glazing, or roof? Rank them and commit."
 },
 "ch8": {
  "title": "Same volume, three shapes",
  "prompt": "Same volume, three different shapes. Rank their cooling bills — and say why before we compute anything."
 },
 "ch9": {
  "title": "Shade it before you're taught shading",
  "prompt": "This south window overheats at noon; this west one at 5pm. Propose shading for both — before we teach shading devices."
 },
 "ch10": {
  "title": "Daylight without the glare",
  "prompt": "The client wants daylight with zero glare and minimal glazing. Possible? Estimate roughly how much window this room needs — commit to a number."
 },
 "ch11": {
  "title": "Sealed classroom, 30 students",
  "prompt": "Seal this classroom with 30 students inside. How long before the air quality fails? What is the cheapest fix? Commit to an estimate."
 }
},
exits:{
 "ch1": {
  "transfer": "Your building keeps you alive by controlling air, heat and light. If the power and water both failed right now, which control would fail first — and what would you notice first?"
 },
 "ch2": {
  "transfer": "Your one-sentence concept answered western sun and a northern park. What breaks in that concept if the site instead has no strong force at all — just a flat, average plot?"
 },
 "ch3": {
  "transfer": "Your list of measurable jobs relied on the roof taking planting and foot traffic. What breaks if the roof structure cannot take the extra load and there is no roof access at all?"
 },
 "ch4": {
  "transfer": "You argued for or against mandatory biodiversity requirements from your assigned role. What breaks in your argument if the opposing side proves the mandate raises housing costs by 15%?"
 },
 "ch5": {
  "transfer": "You predicted which facade of the corniche hotel takes the worst solar punishment. What breaks in your prediction if the hotel were built much closer to the equator?"
 },
 "ch6": {
  "transfer": "Your group picked the more expensive orientation for the rotated floor plate. What breaks in that reasoning if the site instead forces the long axis to run north–south?"
 },
 "ch7": {
  "transfer": "You ranked walls, glazing and roof by heat gain using OTTV logic. What breaks in your ranking if the glazing ratio drops to almost zero?"
 },
 "ch8": {
  "transfer": "You ranked three equal-volume shapes by cooling bill using surface-area-to-volume ratio. What breaks in that ranking if all three are shaded identically on every facade?"
 },
 "ch9": {
  "transfer": "You proposed shading for a south window and a west window. What breaks in your south-facing device if the building moves to the southern hemisphere?"
 },
 "ch10": {
  "transfer": "You estimated a minimal glazing ratio for daylight without glare. What breaks in your estimate if the room is twice as deep from the window wall?"
 },
 "ch11": {
  "transfer": "Your group used a courtyard for stack ventilation — what breaks if the building is single-storey?"
 }
},

/* ---------- Chapter text (In Class / Further Readings) ----------
   The defaults stay in index.html, in each <section data-sci="chN-k">.
   Only instructor edits land here, as {title, html}. */
lessons:{}
};

/* Instructor edits from the dashboard Editor: iedbook/settings/content/{section}/{key} replaces the default above. */
function applyContentOverrides(o){
  Object.entries(o||{}).forEach(([sec,items])=>{
    if(COURSE_CONTENT[sec])Object.entries(items||{}).forEach(([k,v])=>{COURSE_CONTENT[sec][k]=v;});
  });
}
