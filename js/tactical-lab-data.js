/* ============================================================
   TACTICAL LAB -- DATA
   ============================================================
   Each entry is one Tactical Lab piece. Categories must be exactly
   one of: "Manager DNA", "Player Blueprints", "Tactical Vault".

   date is the piece's release date on the site (format: "YYYY-MM-DD"),
   same convention as articles-data.js. The hub grid always sorts by
   this field (newest to oldest), so entries here don't need to be
   listed in date order themselves -- just give each new piece a date
   and the grid will place it correctly on its own.

   team / competition are optional and use the exact same values
   as articles-data.js (see PREMIER_LEAGUE_CLUBS / COMPETITIONS in
   site.js) so the same filter dropdowns can be reused here.

   image / imageLink / imageCredit work exactly like on articles --
   leave them out and the card just renders without a photo.

   Set comingSoon: true for a placeholder card with no detail page
   yet (used so the filter row has something under every category
   even before it's been written up). Real entries need a detail
   page at tactical-lab/<id>.html -- there's no generator script
   for these yet, so write/edit that HTML by hand.

   readTime: shows as "X min read" on the card. There's no content
   array here to count words from automatically (unlike articles),
   so set this by hand: count the words in the finished page's
   body-text, divide by 225, round up. Leave it out and the card
   just won't show a read time.
   ============================================================ */

const tacticalLabEntries = [
  {
    id: "emery-rehearsal",
    category: "Manager DNA",
    title: "Unai Emery: The Rehearsal",
    excerpt: "Aston Villa were the better side at Villa Park against Arsenal this season and still lost. That gap between performance and result is the clearest signature of Unai Emery's management -- built on a level of opposition-specific preparation few of his Premier League peers even attempt.",
    team: "Aston Villa",
    competition: "Premier League",
    date: "2026-09-15",
    image: "images/emerytaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Unai_Emery_-_Sevilla.jpg",
    imageCredit: "Photo: Aleksandr Osipov / CC BY-SA 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "enzo-fernandez-dark-arts",
    category: "Player Blueprints",
    title: "Enzo Fern\u00e1ndez: The Dark Arts",
    excerpt: "Enzo Fern\u00e1ndez was booed by away fans on his Manchester City debut and reunited with the manager who once demanded more from him at Chelsea. Two weeks later, he was the calmest man on the pitch during the most chaotic Manchester derby in years. The mix of nuisance and control that makes him City's most disruptive new signing.",
    team: "Manchester City",
    competition: "Premier League",
    date: "2026-09-15",
    image: "images/enzotaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Argentina_2-0_Per%C3%BA_-_Copa_Am%C3%A9rica_2024_-_Lautaro,_Carboni_y_Enzo.jpg",
    imageCredit: "Photo: Sebas / CC BY 3.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "blackburn-9495-the-sas",
    category: "Tactical Vault",
    title: "Blackburn Rovers 1994/95: The SAS",
    excerpt: "Blackburn Rovers went from the second tier to Premier League champions in four years without ever being the most sophisticated team in England. Alan Shearer scored 34, Chris Sutton scored 15, and Kenny Dalglish built an entire title-winning machine around the two of them finding each other in the penalty box.",
    team: "Blackburn Rovers",
    competition: "Premier League",
    date: "2026-09-15",
    image: "images/roverstaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Ewood_Park_2011.jpg",
    imageCredit: "Photo: Ronnie Macdonald from Chelmsford, United Kingdom / CC BY 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "carrick-shape-shift",
    category: "Manager DNA",
    title: "Michael Carrick: The Shape-Shift",
    excerpt: "Manchester United finished 15th last season. Since Michael Carrick took interim charge in January, no side in the Premier League has taken more points -- built on a formation that quietly changes shape depending on whether United have the ball.",
    team: "Manchester United",
    competition: "Premier League",
    date: "2026-08-19",
    image: "images/carricktaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Manchester_United_v_Burton_Albion,_20_September_2017_(03).jpg",
    imageCredit: "Photo: Ardfern / CC BY-SA 4.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "haaland-one-touch-kill",
    category: "Player Blueprints",
    title: "Erling Haaland: The One-Touch Kill",
    excerpt: "Erling Haaland touches the ball less than almost any forward in the Premier League -- and just won his third Golden Boot in four seasons anyway. The movement and finishing mechanics that make so few touches count for so much.",
    team: "Manchester City",
    competition: "Premier League",
    date: "2026-08-19",
    image: "images/haalandtaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Manchester_City_dressing_room_2022.jpg",
    imageCredit: "Photo: Christian David / CC BY-SA 4.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "man-utd-9899-impact-bench",
    category: "Tactical Vault",
    title: "Manchester United 1998/99: The Impact Bench",
    excerpt: "No English club has won the treble since. How Sir Alex Ferguson rotated a squad deep enough to survive three competitions at once -- and how two substitutes, sent on with the game seemingly gone, settled the biggest night of all in stoppage time.",
    team: "Manchester United",
    competition: "Premier League",
    date: "2026-08-19",
    image: "images/mutd9899taclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Alex_Ferguson_2011.jpg",
    imageCredit: "Photo: Andrea Sartorati / CC BY 2.0 via Wikimedia Commons",
    readTime: 3,
    comingSoon: false
  },
  {
    id: "iraola-hybrid-press",
    category: "Manager DNA",
    title: "Andoni Iraola: The Hybrid Press",
    excerpt: "Liverpool didn't hire Andoni Iraola for continuity -- they hired him because Bournemouth, on a fraction of the budget, pressed the Premier League's biggest clubs off the pitch. How that identity is being transplanted to Anfield.",
    team: "Liverpool",
    competition: "Premier League",
    date: "2026-08-17",
    image: "images/iraolataclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Vitality_Stadium_-_geograph.org.uk_-_6950590.jpg",
    imageCredit: "Photo: Shaun Ferguson / CC BY-SA 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "palmer-shift-and-shoot",
    category: "Player Blueprints",
    title: "Cole Palmer: The Shift and Shoot",
    excerpt: "Cole Palmer's finishing doesn't look rushed, even in the split-second before it happens -- and that's the whole trick. The technique behind Chelsea's record-breaking rookie scorer.",
    team: "Chelsea",
    competition: "Premier League",
    date: "2026-08-17",
    image: "images/palmertaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Fulham_v_Chelsea_20042025_(8).jpg",
    imageCredit: "Photo: Timmy96 / CC0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "chelsea-0405-impossible-defence",
    category: "Tactical Vault",
    title: "Chelsea 2004/05: The Impossible Defence",
    excerpt: "No Premier League team has conceded fewer than 15 goals in a season since -- and two decades on, nobody's got especially close. How Jose Mourinho's first Chelsea side redefined what a defence could look like.",
    team: "Chelsea",
    competition: "Premier League",
    date: "2026-08-17",
    image: "images/mourinhotaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Jose_Mourinho_Chelsea-2013.jpg",
    imageCredit: "Photo: Ronnie Macdonald from Chelmsford, United Kingdom / CC BY 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "arteta-rest-defence",
    category: "Manager DNA",
    title: "Mikel Arteta: The Rest Defence",
    excerpt: "How Arsenal build every attack with its own defensive collapse already accounted for -- the low-conceding, double-pivot structure that carried Mikel Arteta's side to the 2025/26 title.",
    team: "Arsenal",
    competition: "Premier League",
    date: "2026-08-16",
    image: "images/artetataclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Mikel_Arteta_Arsenal_Borussia_Dortmund.jpg",
    imageCredit: "Photo: wonker / CC BY 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "isak-blindside-curve",
    category: "Player Blueprints",
    title: "Alexander Isak: The Blindside Curve",
    excerpt: "The bent run and double movement that turns a straight sprint into an unstoppable blindside curve -- and why Alexander Isak's £125m Liverpool move is only now getting a fair test.",
    team: "Liverpool",
    competition: "Premier League",
    date: "2026-08-16",
    image: "images/isaktaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Sela_Drone_Show,_Alexander_Isak%E2%80%99s_goal_-_geograph.org.uk_-_8014438.jpg",
    imageCredit: "Photo: Anthony Foster / CC BY-SA 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "man-city-1718-centurions",
    category: "Tactical Vault",
    title: "Manchester City 2017/18: The Centurions",
    excerpt: "How Pep Guardiola's inverted full-backs turned a back four into a back three in possession -- the tactical mechanism behind the only 100-point season English football has ever seen.",
    team: "Manchester City",
    competition: "Premier League",
    date: "2026-08-16",
    image: "images/centurionstaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Fernandinho_gets_an_earful_from_Pep_Guardiola_(35805454734).jpg",
    imageCredit: "Photo: Brad Tutterow / CC BY 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "xabi-alonso-back-three-reset",
    category: "Manager DNA",
    title: "Xabi Alonso: The Back-Three Reset",
    excerpt: "The manager who took Bayer Leverkusen through an entire Bundesliga season unbeaten is now rebuilding Chelsea around the same back-three principles. How the system that produced a 51-game unbeaten run is landing at Stamford Bridge.",
    team: "Chelsea",
    competition: "Premier League",
    date: "2026-08-13",
    image: "images/xabitaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Stamford_Bridge_Stadium_Football_Pitch,_2.22.2013.jpg",
    imageCredit: "Photo: WorldTraveller101 / CC BY-SA 3.0 via Wikimedia Commons",
    readTime: 3,
    comingSoon: false
  },
  {
    id: "saka-sudden-stop",
    category: "Player Blueprints",
    title: "Bukayo Saka: The Sudden Stop",
    excerpt: "It isn't top speed that makes Bukayo Saka unstoppable on the right -- it's how fast he can stop. The elite deceleration and change of direction that has made him Arsenal's most reliable attacking outlet since 2019.",
    team: "Arsenal",
    competition: "Premier League",
    date: "2026-08-13",
    image: "images/sakataclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Arsenal_players_training_before_2019_UEFA_Europa_League_final_06.jpg",
    imageCredit: "Photo: Amir Hosseini / CC BY 4.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "arsenal-0304-invincibles",
    category: "Tactical Vault",
    title: "Arsenal 2003/04: The Invincibles",
    excerpt: "The only team to go an entire 38-game Premier League season unbeaten. How Arsene Wenger built a side that defended first through Vieira and Gilberto Silva, then let Thierry Henry punish teams on the counter.",
    team: "Arsenal",
    competition: "Premier League",
    date: "2026-08-13",
    image: "images/wengertaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Ars%C3%A8ne_Wenger_(15339559916).jpg",
    imageCredit: "Photo: Ronnie Macdonald from Chelmsford and Largs, United Kingdom / CC BY 2.0 via Wikimedia Commons",
    readTime: 3,
    comingSoon: false
  },
  {
    id: "maresca-inverted-pivot",
    category: "Manager DNA",
    title: "Enzo Maresca: The Inverted Pivot",
    excerpt: "Enzo Maresca insists he isn't 'copy and paste' -- but the inverted full-back and short-passing structure he built at Chelsea has more in common with the Manchester City he's inherited than he's letting on.",
    team: "Manchester City",
    competition: "Premier League",
    date: "2026-08-11",
    image: "images/marescataclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Untitled-2025-07-568e8c07e973ff5f8a106c3fc8fcbb03-4x3.jpg",
    imageCredit: "Photo: News18 / CC0 via Wikimedia Commons",
    readTime: 3,
    comingSoon: false
  },
  {
    id: "gabriel-set-piece-predator",
    category: "Player Blueprints",
    title: "Gabriel Magalhães: The Set-Piece Predator",
    excerpt: "How Arsenal turn corners into a science, using blockers and crowded six-yard boxes to isolate Gabriel -- the centre-back with more Premier League corner goals than any other player.",
    team: "Arsenal",
    competition: "Premier League",
    date: "2026-08-11",
    image: "images/gabrieltaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Gabriel_Magalh%C3%A3es,_Brahim_Diaz_at_2026_FIFA_World_Cup_by_YantsImages.jpg",
    imageCredit: "Photo: YantsImages / CC BY-SA 4.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "mitoma-studied-feint",
    category: "Player Blueprints",
    title: "Kaoru Mitoma: The Studied Feint",
    excerpt: "The winger who wrote his university thesis on dribbling -- how Kaoru Mitoma's body feints and disguised first touch turn a routine 1v1 into a repeatable weapon.",
    team: "Brighton & Hove Albion",
    competition: "Premier League",
    date: "2026-08-11",
    image: "images/mitomataclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Kaoru_Mitoma_meets_the_New_York_Mets,_July_19,_2023.jpg",
    imageCredit: "Photo: D. Benjamin Miller / CC0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "leicester-1516-counter-attack-kings",
    category: "Tactical Vault",
    title: "Leicester City 2015/16: The Counter-Attack Kings",
    excerpt: "How Claudio Ranieri turned a 5000-1 shot into champions -- Leicester's 4-4-2, the lowest possession of any Premier League title win, and the Kante-Vardy-Mahrez transitions that beat the league's biggest spenders.",
    team: "Leicester City",
    competition: "Premier League",
    date: "2026-08-11",
    image: "images/leicestertaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Claudio_Ranieri_watches_on_(24731897220).jpg",
    imageCredit: "Photo: Ronnie Macdonald from Chelmsford and Largs, United Kingdom / CC BY 2.0 via Wikimedia Commons",
    readTime: 3,
    comingSoon: false
  },
  {
    id: "de-zerbi-press-bait",
    category: "Manager DNA",
    title: "Roberto De Zerbi: The Press-Bait",
    excerpt: "Why De Zerbi's Tottenham park the ball in their own box on purpose -- and how the resulting press-bait turns an opponent's pressure into a route through it.",
    team: "Tottenham Hotspur",
    competition: "Premier League",
    date: "2026-07-14",
    image: "images/RDZtaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Falmer_Stadium_-_night.jpg",
    imageCredit: "Photo: Dominic Alves from Brighton, England / CC BY 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "semenyo-turnover-burst",
    category: "Player Blueprints",
    title: "Antoine Semenyo: The Turnover Burst",
    excerpt: "How Antoine Semenyo turns an opponent's mistake into three seconds of terror -- the sprint in behind that made him one of the Premier League's most dangerous transition weapons.",
    team: "Manchester City",
    competition: "Premier League",
    date: "2026-07-22",
    image: "images/semenyotaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Antoine_Semenyo_Ezri_Konsa_England_v_Ghana_23_June_2026-160.jpg",
    imageCredit: "Photo: Bryan Berlin / CC BY-SA 4.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "hazard-half-space-overload",
    category: "Tactical Vault",
    title: "Eden Hazard: The Half-Space Overload",
    excerpt: "How Antonio Conte's back three freed Eden Hazard from defensive duty and turned Chelsea's left flank into an unsolvable 2v1 during their 2016/17 title run.",
    team: "Chelsea",
    competition: "Premier League",
    date: "2026-07-29",
    image: "images/hazardtaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Eden_Hazard_2012.jpg",
    imageCredit: "Photo: wonker / CC BY 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "hurzeler-touchline-trap",
    category: "Manager DNA",
    title: "Fabian Hürzeler: The Touchline Trap",
    excerpt: "How Fabian Hürzeler turns Brighton's wide press into a trap -- using the touchline itself as an extra defender.",
    team: "Brighton & Hove Albion",
    competition: "Premier League",
    date: "2026-08-10",
    image: "images/fabiantaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:American_Express_Community_Stadium,_near_Brighton_-_geograph.org.uk_-_2859062.jpg",
    imageCredit: "Photo: Julian P Guffogg / CC BY-SA 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "liverpool-1819-full-back-overload",
    category: "Tactical Vault",
    title: "Liverpool 2018/19: The Full-Back Overload",
    excerpt: "How Jürgen Klopp's gegenpress freed Trent Alexander-Arnold and Andy Robertson to become auxiliary wingers on Liverpool's run to the 2019 Champions League.",
    team: "Liverpool",
    competition: "Champions League",
    date: "2026-08-10",
    image: "images/liverpoolcltaclab.jpeg",
    imageLink: "https://commons.wikimedia.org/wiki/File:J%C3%BCrgen_Klopp_mural_in_Jordan_Street,_Liverpool_-_geograph.org.uk_-_8266939.jpg",
    imageCredit: "Photo: John S Turner / CC BY-SA 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  },
  {
    id: "dele-alli-box-crasher",
    category: "Tactical Vault",
    title: "Dele Alli: The Box Crasher",
    excerpt: "How Dele Alli's blindside runs off Harry Kane's dropped movement turned him into Tottenham's second striker in a midfielder's shirt.",
    team: "Tottenham Hotspur",
    competition: "Premier League",
    date: "2026-08-10",
    image: "images/deletaclab.jpg",
    imageLink: "https://commons.wikimedia.org/wiki/File:Dele_Alli_2018_(cropped).jpg",
    imageCredit: "Photo: Tomasz Baranowski from Lelystad, Holland / CC BY 2.0 via Wikimedia Commons",
    readTime: 2,
    comingSoon: false
  }
];
