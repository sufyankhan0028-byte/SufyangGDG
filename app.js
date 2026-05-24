/* ============================================
   IPL SCOUT AI — Live Match Replay Engine
   Ball-by-ball simulation with auto-play
   ============================================ */

// ── Match Configuration ──
const MATCH_CONFIG = {
  team1: { short: 'MI', full: 'Mumbai Indians', color: '#2d5fce', gradient: ['#1a3a6e', '#2d5fce'] },
  team2: { short: 'RR', full: 'Rajasthan Royals', color: '#e84393', gradient: ['#c2185b', '#e84393'] },
  venue: 'Wankhede Stadium, Mumbai',
  matchNumber: 47,
  season: 'IPL 2025',
  target: 186, // RR scored 185/6, MI chasing 186
  firstInningsScore: '185/6',
  firstInningsOvers: '20.0',
  replayIntervalMs: 3000,
};

// ── Ball-by-Ball Data (MI chasing 186 vs RR) ──
const BALL_DATA = [
  // Over 1 - Boult to Rohit & Ishan
  { over: '0.1', totalScore: 0, wickets: 0, event: 'DOT', runs: 0, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Boult starts with a beauty, swinging away from Rohit. Beaten outside off. Excellent start for RR!', aiInsight: 'Boult averages 18.3 in the powerplay this season — his best phase.', winProb: 42, sentiment: { mi: 50, rr: 65 } },
  { over: '0.2', totalScore: 4, wickets: 0, event: 'FOUR', runs: 4, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'FOUR! Rohit leans into a gorgeous cover drive. The ball races to the boundary — pure class from the MI skipper.', aiInsight: 'Rohit\'s cover drive has yielded 68 runs this IPL at a control % of 94.', winProb: 44, sentiment: { mi: 58, rr: 60 } },
  { over: '0.3', totalScore: 5, wickets: 0, event: 'SINGLE', runs: 1, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Nudged to midwicket for a single. Rohit rotates the strike sensibly.', aiInsight: null, winProb: 44, sentiment: { mi: 55, rr: 58 } },
  { over: '0.4', totalScore: 5, wickets: 0, event: 'DOT', runs: 0, batter: 'Ishan Kishan', batterShort: 'Ishan', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Dot ball. Boult angles one across Ishan, who lets it go wisely. Good discipline.', aiInsight: null, winProb: 43, sentiment: { mi: 53, rr: 60 } },
  { over: '0.5', totalScore: 11, wickets: 0, event: 'SIX', runs: 6, batter: 'Ishan Kishan', batterShort: 'Ishan', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'SIX! Ishan charges down the track and launches Boult over long-on! What a way to announce himself! The ball sailed 88 meters.', aiInsight: 'Ishan has hit 12 sixes in the powerplay this season — joint most with Gill.', winProb: 47, sentiment: { mi: 68, rr: 52 } },
  { over: '0.6', totalScore: 13, wickets: 0, event: 'TWO', runs: 2, batter: 'Ishan Kishan', batterShort: 'Ishan', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Driven through mid-off for a couple. Good running between the wickets. 13 off the first over — excellent start for MI!', aiInsight: 'MI average 11.2 runs in the first over when chasing this season — this is above par.', winProb: 48, sentiment: { mi: 70, rr: 48 } },

  // Over 2 - Sandeep Sharma
  { over: '1.1', totalScore: 14, wickets: 0, event: 'SINGLE', runs: 1, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'Flicked off the pads to fine leg. Single taken.', aiInsight: null, winProb: 48, sentiment: { mi: 65, rr: 50 } },
  { over: '1.2', totalScore: 14, wickets: 1, event: 'WICKET', runs: 0, batter: 'Ishan Kishan', batterShort: 'Ishan', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'WICKET! Ishan Kishan is GONE! Edges a length ball to the keeper. Sanju Samson takes a sharp catch diving to his right. MI lose their first!', aiInsight: 'Ishan averages only 14.2 against right-arm medium pace in the powerplay — a known vulnerability.', winProb: 40, sentiment: { mi: 42, rr: 75 } },
  { over: '1.3', totalScore: 14, wickets: 1, event: 'DOT', runs: 0, batter: 'Suryakumar Yadav', batterShort: 'SKY', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'SKY walks in at No.3. Defends solidly. Dot ball. Settling in.', aiInsight: null, winProb: 39, sentiment: { mi: 45, rr: 72 } },
  { over: '1.4', totalScore: 18, wickets: 1, event: 'FOUR', runs: 4, batter: 'Suryakumar Yadav', batterShort: 'SKY', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'FOUR! SKY plays his trademark scoop shot over short fine leg! Outrageous talent on display.', aiInsight: 'SKY\'s scoop/ramp shots have gone for 92 runs this season at a strike rate of 285.', winProb: 43, sentiment: { mi: 60, rr: 62 } },
  { over: '1.5', totalScore: 19, wickets: 1, event: 'SINGLE', runs: 1, batter: 'Suryakumar Yadav', batterShort: 'SKY', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'Guided to third man for one. Smart cricket.', aiInsight: null, winProb: 43, sentiment: { mi: 58, rr: 60 } },
  { over: '1.6', totalScore: 19, wickets: 1, event: 'DOT', runs: 0, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'Good length outside off, Rohit leaves. 6 from the over with a wicket — RR clawed it back.', aiInsight: null, winProb: 42, sentiment: { mi: 55, rr: 62 } },

  // Over 5 (skipping ahead for drama) - Chahal bowling
  { over: '4.1', totalScore: 38, wickets: 1, event: 'DOT', runs: 0, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Yuzvendra Chahal', bowlerShort: 'Chahal', commentary: 'Chahal into the attack. Googly beats Rohit — who was looking to sweep. Close!', aiInsight: 'Chahal\'s googly has taken 8 wickets this season — his most productive variation.', winProb: 44, sentiment: { mi: 52, rr: 63 } },
  { over: '4.2', totalScore: 44, wickets: 1, event: 'SIX', runs: 6, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Yuzvendra Chahal', bowlerShort: 'Chahal', commentary: 'SIX!! Rohit dances down the track and smashes Chahal over long-on! Massive hit — 96 meters! The crowd is ROARING!', aiInsight: 'Rohit has hit 24 sixes against leg-spin in IPL since 2020 — the most by any batter.', winProb: 50, sentiment: { mi: 75, rr: 48 } },
  { over: '4.3', totalScore: 48, wickets: 1, event: 'FOUR', runs: 4, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Yuzvendra Chahal', bowlerShort: 'Chahal', commentary: 'FOUR! Back-to-back boundaries! Rohit sweeps Chahal fine and the ball beats the fielder. Wankhede is electric!', aiInsight: 'Rohit is scoring at 215 SR in this phase — well above his season average of 148.', winProb: 53, sentiment: { mi: 80, rr: 42 } },
  { over: '4.4', totalScore: 48, wickets: 2, event: 'WICKET', runs: 0, batter: 'Suryakumar Yadav', batterShort: 'SKY', bowler: 'Yuzvendra Chahal', bowlerShort: 'Chahal', commentary: 'WICKET!! Chahal strikes back! SKY tries to slog sweep but top-edges it to deep square leg. Riyan Parag takes a well-judged catch. CSK... wait, RR celebrate! Big wicket!', aiInsight: 'SKY averages only 18.7 vs Chahal in T20s — his worst matchup against any bowler with 50+ balls faced.', winProb: 44, sentiment: { mi: 45, rr: 78 } },
  { over: '4.5', totalScore: 49, wickets: 2, event: 'SINGLE', runs: 1, batter: 'Hardik Pandya', batterShort: 'Hardik', bowler: 'Yuzvendra Chahal', bowlerShort: 'Chahal', commentary: 'Hardik Pandya is the new man in. Works one to midwicket for a single off his first ball. Good intent.', aiInsight: null, winProb: 44, sentiment: { mi: 48, rr: 72 } },
  { over: '4.6', totalScore: 49, wickets: 2, event: 'DOT', runs: 0, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Yuzvendra Chahal', bowlerShort: 'Chahal', commentary: 'Chahal finishes with a sharp leg-break. Rohit defends. 11 off the over but with a huge wicket. End of powerplay approaching.', aiInsight: null, winProb: 43, sentiment: { mi: 50, rr: 68 } },

  // Over 10 - Middle overs pressure
  { over: '9.1', totalScore: 82, wickets: 2, event: 'SINGLE', runs: 1, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Ravichandran Ashwin', bowlerShort: 'Ashwin', commentary: 'Ashwin flights one up, Rohit pushes to long-off for one. MI need to accelerate — 104 needed from 65 balls.', aiInsight: 'MI\'s current run rate of 8.2 is below the required 9.6 — pressure building.', winProb: 45, sentiment: { mi: 48, rr: 65 } },
  { over: '9.2', totalScore: 82, wickets: 3, event: 'WICKET', runs: 0, batter: 'Hardik Pandya', batterShort: 'Hardik', bowler: 'Ravichandran Ashwin', bowlerShort: 'Ashwin', commentary: 'WICKET!! Ashwin outfoxes Hardik! Carrom ball spins past the bat and crashes into the stumps. Hardik had no clue. MI in trouble at 82/3!', aiInsight: 'Ashwin\'s carrom ball has a 23% wicket probability in the middle overs — the highest of any delivery type this IPL.', winProb: 35, sentiment: { mi: 32, rr: 82 } },
  { over: '9.3', totalScore: 86, wickets: 3, event: 'FOUR', runs: 4, batter: 'Tilak Varma', batterShort: 'Tilak', bowler: 'Ravichandran Ashwin', bowlerShort: 'Ashwin', commentary: 'FOUR! Tilak Varma counter-attacks immediately! Steps out and drives Ashwin through the covers. Crucial boundary for MI!', aiInsight: 'Tilak averages 52.3 in the middle overs this season — the best among uncapped Indian batters.', winProb: 38, sentiment: { mi: 45, rr: 72 } },
  { over: '9.4', totalScore: 87, wickets: 3, event: 'SINGLE', runs: 1, batter: 'Tilak Varma', batterShort: 'Tilak', bowler: 'Ravichandran Ashwin', bowlerShort: 'Ashwin', commentary: 'Worked to midwicket for a single. Tilak keeps the scoreboard moving.', aiInsight: null, winProb: 38, sentiment: { mi: 46, rr: 70 } },
  { over: '9.5', totalScore: 93, wickets: 3, event: 'SIX', runs: 6, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Ravichandran Ashwin', bowlerShort: 'Ashwin', commentary: 'SIX!! Rohit steps out and launches Ashwin into the upper tier! That\'s his 50 off 33 balls! The skipper raises his bat — Wankhede erupts! 🎉', aiInsight: 'Rohit now has 7 fifties while chasing in IPL 2025 — the most by any batter this season.', winProb: 48, sentiment: { mi: 78, rr: 52 } },
  { over: '9.6', totalScore: 95, wickets: 3, event: 'TWO', runs: 2, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Ravichandran Ashwin', bowlerShort: 'Ashwin', commentary: 'Swept fine for two. 14 off the over — MI needed that. Rohit is on 56*(36). Required rate down to 9.1.', aiInsight: 'This over shifted win probability by +13% for MI — the biggest swing since over 5.', winProb: 50, sentiment: { mi: 72, rr: 55 } },

  // Over 15 - Death overs begin
  { over: '14.1', totalScore: 124, wickets: 3, event: 'DOT', runs: 0, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Boult returns for the death! Bangs one short, Rohit ducks under it. Dot ball. 62 needed from 35.', aiInsight: 'Boult\'s economy in overs 15-20 this season is 7.8 — among the best for left-arm pacers.', winProb: 52, sentiment: { mi: 58, rr: 60 } },
  { over: '14.2', totalScore: 130, wickets: 3, event: 'SIX', runs: 6, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'SIX!! Rohit pulls a short ball over midwicket! He\'s absolutely SMASHING it! The Hitman is in full flow — this is vintage Rohit Sharma!', aiInsight: 'Rohit\'s pull shot has gone for 6 on 71% of occasions when the ball is shorter than 7m this season.', winProb: 58, sentiment: { mi: 82, rr: 45 } },
  { over: '14.3', totalScore: 134, wickets: 3, event: 'FOUR', runs: 4, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'FOUR! Full and wide from Boult, Rohit slashes through point. No chance for the fielder — that\'s his 75 off 46 balls!', aiInsight: null, winProb: 62, sentiment: { mi: 85, rr: 40 } },
  { over: '14.4', totalScore: 134, wickets: 4, event: 'WICKET', runs: 0, batter: 'Tilak Varma', batterShort: 'Tilak', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'WICKET!! Boult gets one to nip back in! Tilak is trapped LBW! The umpire raises his finger without hesitation. Tilak made a valuable 28(22). MI 134/4.', aiInsight: 'Boult\'s inswinger dismisses left-handers 42% of the time in death overs — Tilak was the perfect target.', winProb: 52, sentiment: { mi: 60, rr: 68 } },
  { over: '14.5', totalScore: 135, wickets: 4, event: 'SINGLE', runs: 1, batter: 'Tim David', batterShort: 'T David', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Tim David — the Big Man — strides to the crease. Gets off the mark with a push to mid-off.', aiInsight: 'Tim David\'s SR in death overs across T20s is 198.5 — the highest among all active players.', winProb: 53, sentiment: { mi: 62, rr: 65 } },
  { over: '14.6', totalScore: 137, wickets: 4, event: 'TWO', runs: 2, batter: 'Tim David', batterShort: 'T David', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Driven through the covers for two. 13 off the over but the wicket of Tilak hurts. MI need 49 off 30 balls.', aiInsight: null, winProb: 54, sentiment: { mi: 60, rr: 62 } },

  // Over 17 - Crucial death over
  { over: '16.1', totalScore: 148, wickets: 4, event: 'FOUR', runs: 4, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'FOUR! Rohit flicks off his pads through midwicket! He makes it look SO easy. That\'s 85 off 52 balls — he\'s closing in on a magnificent century!', aiInsight: 'Rohit needs 15 more for his century — he\'s converted 78% of his 80+ scores into hundreds in IPL.', winProb: 60, sentiment: { mi: 78, rr: 48 } },
  { over: '16.2', totalScore: 148, wickets: 4, event: 'DOT', runs: 0, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'Slower ball from Sandeep, Rohit misses the heave. Good change of pace.', aiInsight: null, winProb: 58, sentiment: { mi: 72, rr: 52 } },
  { over: '16.3', totalScore: 154, wickets: 4, event: 'SIX', runs: 6, batter: 'Tim David', batterShort: 'T David', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'SIX!! TIM DAVID GOES MASSIVE! Full toss and he demolishes it over long-on! That traveled 102 meters — one of the biggest hits this season! 🚀', aiInsight: 'Tim David averages 102m distance on his sixes this season — longest average in the IPL.', winProb: 66, sentiment: { mi: 88, rr: 35 } },
  { over: '16.4', totalScore: 155, wickets: 4, event: 'SINGLE', runs: 1, batter: 'Tim David', batterShort: 'T David', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'Smart single to long-on. Rohit back on strike. MI need 31 from 21 balls — advantage MI!', aiInsight: null, winProb: 66, sentiment: { mi: 82, rr: 40 } },
  { over: '16.5', totalScore: 161, wickets: 4, event: 'SIX', runs: 6, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'SIX!!! ROHIT SHARMA REACHES HIS HUNDRED! 💯 Steps down and launches Sandeep over the sightscreen! 100 off 55 balls! The stadium is shaking! What an innings from the captain!', aiInsight: 'This is Rohit\'s 3rd IPL hundred — and his fastest. Previous best was 60 balls vs KKR in 2012.', winProb: 74, sentiment: { mi: 95, rr: 28 } },
  { over: '16.6', totalScore: 163, wickets: 4, event: 'TWO', runs: 2, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Sandeep Sharma', bowlerShort: 'Sandeep', commentary: 'Drilled to deep cover for two. 19 from the over! MI absolutely dominated. Need just 23 from 18 balls with 6 wickets in hand. This is MI\'s game to lose now.', aiInsight: 'MI\'s win probability has jumped from 54% to 74% in the last 2 overs — the biggest acceleration this innings.', winProb: 76, sentiment: { mi: 92, rr: 30 } },

  // Over 19 - Penultimate over drama  
  { over: '18.1', totalScore: 172, wickets: 4, event: 'SINGLE', runs: 1, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Boult returns for the 19th over. Rohit works one to midwicket. MI need 14 from 11 balls.', aiInsight: 'With 14 needed from 11, MI\'s win probability model shows 82% — but Boult has defended 15+ in an over before.', winProb: 82, sentiment: { mi: 85, rr: 38 } },
  { over: '18.2', totalScore: 172, wickets: 5, event: 'WICKET', runs: 0, batter: 'Tim David', batterShort: 'T David', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'WICKET!! HUGE MOMENT! Tim David goes for a big swing and gets a thick edge to the keeper! Sanju Samson pouches it. Game ON! MI 172/5, need 14 from 10.', aiInsight: 'This wicket drops MI\'s probability by 12% — Tim David was scoring at 215 SR in this innings.', winProb: 68, sentiment: { mi: 55, rr: 72 } },
  { over: '18.3', totalScore: 178, wickets: 5, event: 'SIX', runs: 6, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'SIX!!! ROHIT SHARMA IS NOT HUMAN! Full ball on the pads, he flicks it over deep square leg with absolute disdain! 108*(58) — he\'s putting on an exhibition! Just 8 needed from 9 balls!', aiInsight: 'Rohit has now hit 7 sixes in this innings — his joint-most in any IPL innings.', winProb: 88, sentiment: { mi: 92, rr: 30 } },
  { over: '18.4', totalScore: 178, wickets: 5, event: 'DOT', runs: 0, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Wide yorker from Boult, Rohit can\'t reach it. Dot ball. Boult isn\'t giving up.', aiInsight: null, winProb: 86, sentiment: { mi: 88, rr: 35 } },
  { over: '18.5', totalScore: 182, wickets: 5, event: 'FOUR', runs: 4, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'FOUR! Low full toss and Rohit drives it past the bowler! The ball races to the long-off boundary! MI need just 4 from 7 balls! This is virtually done!', aiInsight: null, winProb: 95, sentiment: { mi: 95, rr: 22 } },
  { over: '18.6', totalScore: 183, wickets: 5, event: 'SINGLE', runs: 1, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Trent Boult', bowlerShort: 'Boult', commentary: 'Single to third man. MI need just 3 from the last over. Rohit is on 113*(61). One of the greatest IPL innings ever! The last over is a formality now.', aiInsight: 'Win probability at 97%. Only a hat-trick of wickets can stop MI now.', winProb: 97, sentiment: { mi: 96, rr: 18 } },

  // Over 20 - The final over!
  { over: '19.1', totalScore: 184, wickets: 5, event: 'SINGLE', runs: 1, batter: 'Nehal Wadhera', batterShort: 'Nehal', bowler: 'Yuzvendra Chahal', bowlerShort: 'Chahal', commentary: 'Chahal bowls the final over. Nehal pushes to cover for one. MI need 2 from 5 balls. The crowd is on their feet, sensing victory!', aiInsight: null, winProb: 98, sentiment: { mi: 97, rr: 15 } },
  { over: '19.2', totalScore: 184, wickets: 5, event: 'DOT', runs: 0, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Yuzvendra Chahal', bowlerShort: 'Chahal', commentary: 'Chahal fires one in quick, Rohit misses the sweep! Dot ball! Drama!', aiInsight: null, winProb: 97, sentiment: { mi: 92, rr: 22 } },
  { over: '19.3', totalScore: 186, wickets: 5, event: 'TWO', runs: 2, batter: 'Rohit Sharma', batterShort: 'Rohit', bowler: 'Yuzvendra Chahal', bowlerShort: 'Chahal', commentary: '🏆 THAT\'S IT! MUMBAI INDIANS WIN! Rohit drives through the covers and they run two! MI WIN BY 5 WICKETS with 3 balls to spare! Rohit Sharma finishes unbeaten on 115*(63) — an IMMORTAL innings! The skipper leads from the front with one of the greatest IPL knocks EVER! 🎉🏏', aiInsight: 'Final Stats — Rohit: 115*(63), 8×4, 7×6, SR: 182.5. Player of the Match without a doubt. MI\'s 5th win in their last 6 chases.', winProb: 100, sentiment: { mi: 99, rr: 35 } },
];

// ── Application State ──
const state = {
  currentBallIndex: -1,
  isPlaying: false,
  intervalId: null,
  score: 0,
  wickets: 0,
  currentOver: '0.0',
  balls: [],
  batters: {},
  bowlers: {},
  commentary: [],
  winProbHistory: [{ over: '0.0', mi: 42, rr: 58 }],
  lastEvent: null,
  matchComplete: false,
  activeBatter1: null,
  activeBatter2: null,
  activeBowler: null,
  wagonWheelShots: [],
  activePersona: 'harsha',
};

// ── DOM References ──
const DOM = {
  // Match header
  team1Logo: null,
  team1Name: null,
  team1Score: null,
  team1Overs: null,
  team2Logo: null,
  team2Name: null,
  team2Score: null,
  team2Overs: null,
  matchStatus: null,
  matchTarget: null,
  rrValue: null,
  timerDisplay: null,

  // Scoreboard
  batter1Row: null,
  batter2Row: null,
  bowler1Row: null,
  ballTimeline: null,

  // Probability
  probCanvas: null,
  miProbDisplay: null,
  cskProbDisplay: null,
  momentsList: null,

  // Commentary
  commentaryFeed: null,

  // Sentiment
  miGauge: null,
  cskGauge: null,
  sentimentTimeline: null,
  tweetCount: null,
};

// ── Initialize Application ──
function init() {
  cacheDOMElements();
  setupMatchHeader();
  setupNavigation();
  setupPersonaToggle();
  setupStrategyToggle();
  setupSocialTabs();
  setupCopyButton();
  setupRefreshButton();
  drawWinProbChart();
  drawWagonWheel();
  drawSentimentGauges(50, 50);
  drawSentimentTimeline();
  startReplay();
}

function cacheDOMElements() {
  // We'll query them as needed since we rebuild some elements
}

// ── Setup Match Header for MI vs RR ──
function setupMatchHeader() {
  const teamLeft = document.querySelector('.team-left');
  const teamRight = document.querySelector('.team-right');

  // Update team 1 (MI - batting)
  const t1Logo = teamLeft.querySelector('.team-logo');
  t1Logo.style.background = `linear-gradient(135deg, ${MATCH_CONFIG.team1.gradient[0]}, ${MATCH_CONFIG.team1.gradient[1]})`;
  t1Logo.textContent = MATCH_CONFIG.team1.short;

  const t1Info = teamLeft.querySelector('.team-info');
  t1Info.querySelector('.team-name').textContent = MATCH_CONFIG.team1.full;
  t1Info.querySelector('.team-score').innerHTML = `0<span class="score-sep">/</span><span class="wickets">0</span>`;
  t1Info.querySelector('.team-overs').textContent = '(0.0 ov)';

  // Update team 2 (RR - bowling)
  const t2Logo = teamRight.querySelector('.team-logo');
  t2Logo.style.background = `linear-gradient(135deg, ${MATCH_CONFIG.team2.gradient[0]}, ${MATCH_CONFIG.team2.gradient[1]})`;
  t2Logo.textContent = MATCH_CONFIG.team2.short;

  const t2Info = teamRight.querySelector('.team-info');
  t2Info.querySelector('.team-name').textContent = MATCH_CONFIG.team2.full;
  t2Info.querySelector('.team-score').innerHTML = `${MATCH_CONFIG.firstInningsScore}`;
  t2Info.querySelector('.team-overs').textContent = `(${MATCH_CONFIG.firstInningsOvers} ov)`;

  // Match center
  document.querySelector('.match-target').textContent = `Target: ${MATCH_CONFIG.target}`;
  document.querySelector('.rr-value').textContent = (MATCH_CONFIG.target / 20).toFixed(2);

  // Footer
  const footerMeta = document.querySelector('.footer-meta');
  footerMeta.innerHTML = `
    <span>Data refreshed every 3s</span>
    <span class="footer-sep">•</span>
    <span>Match #${MATCH_CONFIG.matchNumber} • ${MATCH_CONFIG.season}</span>
    <span class="footer-sep">•</span>
    <span>${MATCH_CONFIG.venue}</span>
  `;

  // Prob indicators
  document.querySelector('.prob-mi').innerHTML = `MI <strong id="miProb">42%</strong>`;
  document.querySelector('.prob-csk').innerHTML = `RR <strong id="cskProb">58%</strong>`;
  document.querySelector('.prob-csk').classList.remove('prob-csk');
  document.querySelector('.prob-mi + .prob-team')?.classList.add('prob-rr');
}

// ── Replay Engine ──
function startReplay() {
  if (state.isPlaying) return;
  state.isPlaying = true;

  // Play first ball immediately
  playNextBall();

  state.intervalId = setInterval(() => {
    if (state.currentBallIndex >= BALL_DATA.length - 1) {
      stopReplay();
      return;
    }
    playNextBall();
  }, MATCH_CONFIG.replayIntervalMs);
}

function stopReplay() {
  state.isPlaying = false;
  if (state.intervalId) {
    clearInterval(state.intervalId);
    state.intervalId = null;
  }
}

async function playNextBall() {
  state.currentBallIndex++;
  if (state.currentBallIndex >= BALL_DATA.length) {
    stopReplay();
    state.matchComplete = true;
    return;
  }

  const ball = BALL_DATA[state.currentBallIndex];
  state.score = ball.totalScore;
  state.wickets = ball.wickets;
  state.currentOver = ball.over;
  state.lastEvent = ball.event;

  // Track batter stats
  if (!state.batters[ball.batterShort]) {
    state.batters[ball.batterShort] = { name: ball.batter, runs: 0, balls: 0, fours: 0, sixes: 0 };
  }
  state.batters[ball.batterShort].balls++;
  state.batters[ball.batterShort].runs += ball.runs;
  if (ball.event === 'FOUR') state.batters[ball.batterShort].fours++;
  if (ball.event === 'SIX') state.batters[ball.batterShort].sixes++;

  // Track bowler stats
  if (!state.bowlers[ball.bowlerShort]) {
    state.bowlers[ball.bowlerShort] = { name: ball.bowler, overs: 0, runs: 0, wickets: 0, balls: 0 };
  }
  state.bowlers[ball.bowlerShort].balls++;
  state.bowlers[ball.bowlerShort].runs += ball.runs;
  if (ball.event === 'WICKET') state.bowlers[ball.bowlerShort].wickets++;

  // Track active players
  state.activeBatter1 = ball.batterShort;
  state.activeBowler = ball.bowlerShort;

  // Win probability
  state.winProbHistory.push({ over: ball.over, mi: ball.winProb, rr: 100 - ball.winProb });

  // Generate wagon wheel shot
  if (ball.runs > 0 && ball.event !== 'WICKET') {
    state.wagonWheelShots.push({
      angle: Math.random() * Math.PI * 2,
      distance: ball.event === 'SIX' ? 0.95 : ball.event === 'FOUR' ? 0.8 : 0.3 + Math.random() * 0.3,
      runs: ball.runs,
      event: ball.event,
    });
  }

  // Track balls in current over for timeline
  const overNum = Math.floor(parseFloat(ball.over));
  const currentOverBalls = BALL_DATA
    .slice(0, state.currentBallIndex + 1)
    .filter(b => Math.floor(parseFloat(b.over)) === overNum);
  state.balls = currentOverBalls;

// Architecture:
  // Replay Engine → (Match Event Payload)
  //                    │
  //      ┌─────────────┼─────────────┐
  //      ▼             ▼             ▼
  // [Stats AI]    [Comms AI]   [Strategy AI]   [Social AI]
  //      │             │             │             │
  //      └─────────────┼─────────────┴─────────────┘
  //                    ▼
  //           [Aggregated Payload]
  //                    │
  //               [Dashboard UI]

  // Simulate Parallel AI Agents
  const statsAgent = async () => {
    await new Promise(resolve => setTimeout(resolve, 40));
    updateScoreboard(ball);
    updateBallTimeline(ball);
    updateWinProbability(ball);
    updateMatchHeader(ball);
    updateTimer();
    drawWagonWheel();
    return { status: 'stats_updated', winProb: ball.winProb };
  };

  const commsAgent = async () => {
    await new Promise(resolve => setTimeout(resolve, 70));
    addCommentary(ball);
    return { status: 'comms_generated', persona: state.commentaryMode };
  };

  const strategyAgent = async () => {
    await new Promise(resolve => setTimeout(resolve, 110));
    updateStrategyPanel(ball);
    return { status: 'strategy_analyzed' };
  };

  const socialAgent = async () => {
    await new Promise(resolve => setTimeout(resolve, 150));
    updateSentiment(ball);
    updateSocialPosts(ball);
    return { status: 'social_generated', sentimentScore: currentSentiment.toFixed(1) };
  };

  // Trigger all agents simultaneously after the replay event
  const [statsRes, commsRes, strategyRes, socialRes] = await Promise.all([
    statsAgent(),
    commsAgent(),
    strategyAgent(),
    socialAgent()
  ]);

  // Aggregate outputs into one payload
  const aggregatedPayload = {
    eventId: state.currentBallIndex,
    over: ball.over,
    event: ball.event,
    results: {
      stats: statsRes,
      commentary: commsRes,
      strategy: strategyRes,
      social: socialRes
    }
  };

  console.log('[IPL Scout AI Backend Simulation] Aggregated Payload:', aggregatedPayload);
}

// ── UI Update Functions ──

function updateMatchHeader(ball) {
  const t1Info = document.querySelector('.team-left .team-info');
  const scoreEl = t1Info.querySelector('.team-score');
  const oversEl = t1Info.querySelector('.team-overs');

  scoreEl.innerHTML = `${state.score}<span class="score-sep">/</span><span class="wickets">${state.wickets}</span>`;
  oversEl.textContent = `(${state.currentOver} ov)`;

  // Flash score
  scoreEl.classList.add('score-updated');
  setTimeout(() => scoreEl.classList.remove('score-updated'), 1000);

  // Required run rate
  const oversFloat = parseFloat(state.currentOver);
  const oversBowled = Math.floor(oversFloat) + (oversFloat % 1) * 10 / 6;
  const ballsRemaining = 120 - Math.round(oversBowled * 6);
  const runsNeeded = MATCH_CONFIG.target - state.score;
  const rrr = ballsRemaining > 0 ? ((runsNeeded / ballsRemaining) * 6).toFixed(2) : '0.00';

  document.querySelector('.rr-value').textContent = rrr;

  // Check if match won
  if (state.score >= MATCH_CONFIG.target) {
    document.querySelector('.match-status').textContent = 'MI WON!';
    document.querySelector('.match-status').style.color = '#39ff14';
    document.querySelector('.match-target').textContent = `MI won by ${10 - state.wickets} wickets`;
  }
}

function updateScoreboard(ball) {
  const scoreboard = document.getElementById('scoreboard');
  const battingSection = scoreboard.querySelectorAll('.scoreboard-section')[0];
  const bowlingSection = scoreboard.querySelectorAll('.scoreboard-section')[1];

  // Get top 2 active batters (by most recent activity + not out)
  const activeBatters = Object.entries(state.batters)
    .filter(([key]) => {
      // Check if dismissed
      const dismissed = BALL_DATA.slice(0, state.currentBallIndex + 1)
        .some(b => b.event === 'WICKET' && b.batterShort === key);
      return !dismissed;
    })
    .sort((a, b) => b[1].runs - a[1].runs)
    .slice(0, 2);

  // Batting table
  const batTable = battingSection.querySelector('.score-table');
  let batHTML = `
    <div class="score-row score-header">
      <span class="col-name">Batter</span>
      <span class="col-stat">R</span>
      <span class="col-stat">B</span>
      <span class="col-stat">4s</span>
      <span class="col-stat">6s</span>
      <span class="col-stat">SR</span>
    </div>
  `;

  activeBatters.forEach(([key, b], i) => {
    const sr = b.balls > 0 ? ((b.runs / b.balls) * 100).toFixed(1) : '0.0';
    const isOnStrike = key === ball.batterShort;
    batHTML += `
      <div class="score-row ${isOnStrike ? 'batter-active' : ''}" id="batter${i + 1}">
        <span class="col-name">
          ${isOnStrike ? '<span class="active-indicator"></span>' : ''}
          ${b.name}
          ${key === 'Rohit' ? '<span class="batter-badge">C</span>' : ''}
        </span>
        <span class="col-stat highlight-runs">${b.runs}</span>
        <span class="col-stat">${b.balls}</span>
        <span class="col-stat">${b.fours}</span>
        <span class="col-stat highlight-six">${b.sixes}</span>
        <span class="col-stat highlight-sr">${sr}</span>
      </div>
    `;
  });
  batTable.innerHTML = batHTML;

  // Current bowler
  const bowlerData = state.bowlers[ball.bowlerShort];
  if (bowlerData) {
    const bowlTable = bowlingSection.querySelector('.score-table');
    const totalBalls = bowlerData.balls;
    const overs = `${Math.floor(totalBalls / 6)}.${totalBalls % 6}`;
    const er = totalBalls > 0 ? ((bowlerData.runs / totalBalls) * 6).toFixed(1) : '0.0';

    bowlTable.innerHTML = `
      <div class="score-row score-header">
        <span class="col-name">Bowler</span>
        <span class="col-stat">O</span>
        <span class="col-stat">M</span>
        <span class="col-stat">R</span>
        <span class="col-stat">W</span>
        <span class="col-stat">ER</span>
      </div>
      <div class="score-row bowler-active" id="bowler1">
        <span class="col-name">
          <span class="active-indicator bowl-indicator"></span>
          ${bowlerData.name}
        </span>
        <span class="col-stat">${overs}</span>
        <span class="col-stat">0</span>
        <span class="col-stat">${bowlerData.runs}</span>
        <span class="col-stat highlight-wicket">${bowlerData.wickets}</span>
        <span class="col-stat">${er}</span>
      </div>
    `;
  }

  // Partnership - calculate from last wicket
  const lastWicketIdx = BALL_DATA.slice(0, state.currentBallIndex)
    .findLastIndex(b => b.event === 'WICKET');
  const partnershipBalls = BALL_DATA.slice(lastWicketIdx + 1, state.currentBallIndex + 1);
  const partRuns = partnershipBalls.reduce((sum, b) => sum + b.runs, 0);
  const partBalls = partnershipBalls.length;
  const partPct = Math.min((partRuns / 50) * 100, 100);

  const partBar = scoreboard.querySelector('.partnership-bar');
  if (partBar) {
    partBar.querySelector('.partnership-value').textContent = `${partRuns} (${partBalls})`;
    partBar.querySelector('.partnership-fill').style.width = `${partPct}%`;
  }
}

function updateBallTimeline(ball) {
  const timeline = document.getElementById('ballTimeline');
  const overNum = Math.floor(parseFloat(ball.over));
  const overBalls = BALL_DATA
    .slice(0, state.currentBallIndex + 1)
    .filter(b => Math.floor(parseFloat(b.over)) === overNum);

  timeline.innerHTML = '';
  overBalls.forEach((b, i) => {
    const div = document.createElement('div');
    let cls = 'ball ';
    let text = '';

    switch (b.event) {
      case 'DOT': cls += 'ball-dot'; text = '0'; break;
      case 'SINGLE': cls += 'ball-single'; text = '1'; break;
      case 'TWO': cls += 'ball-two'; text = '2'; break;
      case 'FOUR': cls += 'ball-four'; text = '4'; break;
      case 'SIX': cls += 'ball-six'; text = '6'; break;
      case 'WICKET': cls += 'ball-wicket'; text = 'W'; break;
      default: cls += 'ball-dot'; text = b.runs.toString();
    }

    div.className = cls;
    div.textContent = text;
    div.style.animationDelay = `${i * 0.05}s`;
    timeline.appendChild(div);
  });

  // Update "This Over" subtitle
  const overSection = timeline.closest('.scoreboard-section');
  if (overSection) {
    const subtitle = overSection.querySelector('.section-subtitle');
    if (subtitle) {
      subtitle.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
        </svg>
        Over ${overNum + 1} (${ball.bowler})
      `;
    }
  }
}

// ── Typewriter Helper ──
let typeWriterId = 0;
async function typeWriterHTML(element, htmlString, speed = 8) {
  const currentId = ++typeWriterId;
  element.dataset.typeWriterId = currentId;
  element.innerHTML = '';
  
  const temp = document.createElement('div');
  temp.innerHTML = htmlString;
  
  async function typeNode(node, target) {
    if (element.dataset.typeWriterId != currentId) return;
    
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent;
      const textNode = document.createTextNode('');
      target.appendChild(textNode);
      for (let i = 0; i < text.length; i++) {
        if (element.dataset.typeWriterId != currentId) return;
        textNode.textContent += text[i];
        await new Promise(r => setTimeout(r, speed));
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = document.createElement(node.tagName);
      for (let attr of node.attributes) {
        el.setAttribute(attr.name, attr.value);
      }
      target.appendChild(el);
      for (let child of node.childNodes) {
        await typeNode(child, el);
      }
    }
  }
  
  for (let child of temp.childNodes) {
    await typeNode(child, element);
  }
}

function addCommentary(ball) {
  const feed = document.getElementById('commentaryFeed');
  const persona = state.activePersona;

  // Generate persona-specific commentary
  const generatedText = generatePersonaCommentary(ball, persona);

  const item = document.createElement('div');
  let eventClass = `persona-${persona}`;
  let eventHTML = '';

  if (ball.event === 'SIX') {
    eventClass += ' commentary-highlight';
    eventHTML = `<div class="commentary-event event-six">SIX!</div>`;
  } else if (ball.event === 'FOUR') {
    eventHTML = `<div class="commentary-event event-four">FOUR!</div>`;
  } else if (ball.event === 'WICKET') {
    eventHTML = `<div class="commentary-event event-wicket">WICKET!</div>`;
  }

  // Persona-specific insight label
  const insightLabels = {
    harsha: 'Harsha\'s Take',
    twitter: '🔥 Hot Take',
    mumbai: 'Bhai ka Gyaan',
  };

  let aiHTML = '';
  if (ball.aiInsight) {
    const personaInsight = generatePersonaInsight(ball, persona);
    aiHTML = `
      <div class="ai-insight insight-${persona}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
        </svg>
        <span><strong>${insightLabels[persona]}:</strong> ${personaInsight}</span>
      </div>
    `;
  }

  item.className = `commentary-item ${eventClass}`;
  item.innerHTML = `
    <div class="commentary-over">${ball.over}</div>
    <div class="commentary-content">
      ${eventHTML}
      <div class="typewriter-content"></div>
    </div>
  `;

  // Store ball reference on element for persona switching
  item.dataset.ballIndex = state.currentBallIndex;

  // Add with animation
  item.style.opacity = '0';
  item.style.transform = 'translateY(-10px)';
  feed.insertBefore(item, feed.firstChild);

  requestAnimationFrame(() => {
    item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    item.style.opacity = '1';
    item.style.transform = 'translateY(0)';
  });

  // Apply typewriter to commentary
  const twContent = item.querySelector('.typewriter-content');
  if (twContent) {
    const fullHTML = `<p>${generatedText}</p>${aiHTML}`;
    typeWriterHTML(twContent, fullHTML, 8);
  }

  // Store ball reference on element for persona switching
  item.dataset.ballIndex = state.currentBallIndex;

  // Add with animation
  item.style.opacity = '0';
  item.style.transform = 'translateY(-10px)';
  feed.insertBefore(item, feed.firstChild);

  requestAnimationFrame(() => {
    item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    item.style.opacity = '1';
    item.style.transform = 'translateY(0)';
  });

  // Keep max 20 items
  while (feed.children.length > 20) {
    feed.removeChild(feed.lastChild);
  }
}

function updateWinProbability(ball) {
  // Update indicators
  const miProbEl = document.getElementById('miProb');
  const cskProbEl = document.getElementById('cskProb');
  if (miProbEl) miProbEl.textContent = `${ball.winProb}%`;
  if (cskProbEl) cskProbEl.textContent = `${100 - ball.winProb}%`;

  // Redraw chart
  drawWinProbChart();

  // Update key moments
  updateKeyMoments(ball);
}

function updateKeyMoments(ball) {
  const momentsList = document.querySelector('.moments-list');
  if (!momentsList) return;

  // Find significant probability shifts
  const history = state.winProbHistory;
  if (history.length < 2) return;

  const shifts = [];
  for (let i = 1; i < history.length; i++) {
    const diff = history[i].mi - history[i - 1].mi;
    if (Math.abs(diff) >= 5) {
      const ballData = BALL_DATA[i - 1];
      shifts.push({
        over: history[i].over,
        shift: diff,
        text: ballData ? `${ballData.batter}: ${ballData.event} — ${Math.abs(diff)}% ${diff > 0 ? 'swing to MI' : 'swing to RR'}` : '',
      });
    }
  }

  // Show top 3 biggest shifts
  const topShifts = shifts.sort((a, b) => Math.abs(b.shift) - Math.abs(a.shift)).slice(0, 3);

  momentsList.innerHTML = '';
  topShifts.forEach(s => {
    const isPositive = s.shift > 0;
    momentsList.innerHTML += `
      <div class="moment-item ${isPositive ? 'moment-positive' : 'moment-negative'}">
        <span class="moment-over">${s.over}</span>
        <span class="moment-text">${s.text}</span>
        <span class="moment-shift ${isPositive ? 'shift-up' : 'shift-down'}">${isPositive ? '+' : ''}${s.shift}%</span>
      </div>
    `;
  });
}

function updateStrategyPanel(ball) {
  // Update strategy metrics
  const runsNeeded = MATCH_CONFIG.target - state.score;
  const oversFloat = parseFloat(state.currentOver);
  const oversBowled = Math.floor(oversFloat) + (oversFloat % 1) * 10 / 6;
  const ballsRemaining = Math.max(0, 120 - Math.round(oversBowled * 6));
  const rrr = ballsRemaining > 0 ? ((runsNeeded / ballsRemaining) * 6).toFixed(2) : '0.00';
  const wicketsLeft = 10 - state.wickets;

  // Update batting strategy
  const battingPanel = document.getElementById('battingStrategy');
  if (battingPanel) {
    const metrics = battingPanel.querySelectorAll('.strat-metric-value');
    if (metrics.length >= 4) {
      metrics[0].textContent = Math.max(0, runsNeeded);
      metrics[1].textContent = ballsRemaining;
      metrics[2].textContent = rrr;
      metrics[3].textContent = wicketsLeft;
    }

    // Update recommendation
    const battingRecBody = battingPanel.querySelector('#battingRecBody');
    if (battingRecBody && ball) {
      const recs = getBattingRecommendations(ball, runsNeeded, ballsRemaining, wicketsLeft);
      battingRecBody.innerHTML = recs.map((r, i) => `
        <div class="rec-card">
          <div class="rec-icon">🏏</div>
          <div class="rec-content">
            <div class="rec-title">Tactical Move ${i + 1}</div>
            <div class="rec-text" id="battingTypewriter${i}"></div>
          </div>
        </div>
      `).join('');

      recs.forEach((r, i) => {
        const twContent = document.getElementById(`battingTypewriter${i}`);
        if (twContent) typeWriterHTML(twContent, r, 8);
      });
    }

    // Update matchups
    const matchupCards = battingPanel.querySelector('.matchup-cards');
    if (matchupCards && ball) {
      const currentBatter = state.batters[ball.batterShort];
      if (currentBatter) {
        const sr = currentBatter.balls > 0 ? ((currentBatter.runs / currentBatter.balls) * 100).toFixed(1) : '0.0';
        const isFavorable = parseFloat(sr) > 140;
        matchupCards.innerHTML = `
          <div class="matchup-card ${isFavorable ? 'matchup-favorable' : 'matchup-neutral'}">
            <div class="matchup-header">
              <span class="matchup-batter">${ball.batterShort} vs ${ball.bowlerShort}</span>
              <span class="matchup-verdict ${isFavorable ? 'verdict-good' : 'verdict-neutral'}">${isFavorable ? 'Advantage Batter' : 'Even Contest'}</span>
            </div>
            <div class="matchup-stats">
              <div class="matchup-stat">
                <span class="stat-label">SR</span>
                <span class="stat-value">${sr}</span>
              </div>
              <div class="matchup-stat">
                <span class="stat-label">Runs</span>
                <span class="stat-value">${currentBatter.runs}</span>
              </div>
              <div class="matchup-stat">
                <span class="stat-label">Balls</span>
                <span class="stat-value">${currentBatter.balls}</span>
              </div>
            </div>
          </div>
        `;
      }
    }
  }

  // Update bowling strategy
  const bowlingPanel = document.getElementById('bowlingStrategy');
  if (bowlingPanel) {
    const metrics = bowlingPanel.querySelectorAll('.strat-metric-value');
    if (metrics.length >= 4) {
      metrics[0].textContent = Math.max(0, runsNeeded);
      metrics[1].textContent = ballsRemaining;
      metrics[2].textContent = state.wickets;
      metrics[3].textContent = Math.ceil(ballsRemaining / 6);
    }

    // Update bowling recommendation
    const bowlingRecBody = bowlingPanel.querySelector('#bowlingRecBody');
    if (bowlingRecBody && ball) {
      const recs = getBowlingRecommendations(ball, runsNeeded, ballsRemaining, wicketsLeft);
      bowlingRecBody.innerHTML = recs.map((r, i) => `
        <div class="rec-card">
          <div class="rec-icon">🎯</div>
          <div class="rec-content">
            <div class="rec-title">Tactical Move ${i + 1}</div>
            <div class="rec-text" id="bowlingTypewriter${i}"></div>
          </div>
        </div>
      `).join('');

      recs.forEach((r, i) => {
        const twContent = document.getElementById(`bowlingTypewriter${i}`);
        if (twContent) typeWriterHTML(twContent, r, 8);
      });
    }
  }
}

function getBattingRecommendations(ball, runsNeeded, ballsRemaining, wicketsLeft) {
  if (runsNeeded <= 0) return [
    "<strong>Match Won!</strong> No further tactics required.",
    "Celebrate the victory.",
    "Prepare for post-match presentation."
  ];

  const reqRate = ballsRemaining > 0 ? (runsNeeded / ballsRemaining * 6).toFixed(1) : 0;
  const recommendations = [];

  if (reqRate > 10) {
    recommendations.push(`<strong>Accelerate immediately.</strong> Required rate is ${reqRate}. ${ball.batterShort} must target boundaries early in the over.`);
  } else {
    recommendations.push(`<strong>Rotate the strike.</strong> Required rate of ${reqRate} is manageable. Avoid dot balls against ${ball.bowlerShort}.`);
  }

  if (wicketsLeft < 5) {
    recommendations.push(`<strong>Protect the tail.</strong> With only ${wicketsLeft} wickets left, ${ball.batterShort} needs to farm the strike.`);
  } else {
    recommendations.push(`<strong>Capitalize on matchups.</strong> ${ball.batterShort} has a strong record here. Look to target the shorter boundary.`);
  }

  if (ballsRemaining <= 18) {
    recommendations.push(`<strong>Death over execution.</strong> Anticipate wide yorkers from ${ball.bowlerShort}. Use the crease to disrupt their length.`);
  } else {
    recommendations.push(`<strong>Build the partnership.</strong> Set up a stable base for the final 3 overs. Target 10-12 runs per over safely.`);
  }

  return recommendations;
}

function getBowlingRecommendations(ball, runsNeeded, ballsRemaining, wicketsLeft) {
  if (runsNeeded <= 0) return [
    "<strong>Match Lost.</strong> Analyze areas of improvement.",
    "Review death bowling execution.",
    "Assess fielding placements."
  ];

  const reqRate = ballsRemaining > 0 ? (runsNeeded / ballsRemaining * 6).toFixed(1) : 0;
  const recommendations = [];

  if (reqRate > 10) {
    recommendations.push(`<strong>Bowl to the field.</strong> Force the batters to hit to the longer boundaries. Avoid giving pace on the ball.`);
  } else {
    recommendations.push(`<strong>Attack the stumps.</strong> Batters will look for singles. Keep a tight line and cramp ${ball.batterShort} for room.`);
  }

  if (ball.batterShort === 'Rohit') {
    recommendations.push(`<strong>Avoid the short ball.</strong> Rohit's pull shot is lethal. Bowl full and wide outside off stump to restrict scoring.`);
  } else if (ball.batterShort === 'SKY') {
    recommendations.push(`<strong>Pace off into the pitch.</strong> SKY loves pace on the ball for his sweeps. Use cutters and slower bouncers.`);
  } else {
    recommendations.push(`<strong>Mix up the lengths.</strong> Don't let ${ball.batterShort} settle into a rhythm. Use the slower bouncer as a surprise weapon.`);
  }

  if (ballsRemaining <= 18) {
    recommendations.push(`<strong>Bring Boult back now.</strong> His death-over economy is 7.2 this season. Set a deep point and long-off.`);
  } else {
    recommendations.push(`<strong>RR should avoid attacking spin on this surface.</strong> Use Chahal to bowl cross-seam to extract grip and restrict boundaries.`);
  }

  return recommendations;
}

let currentSentiment = 5.0;

function updateSentiment(ball) {
  if (!ball) return;

  // Update base on event
  if (ball.event === 'WICKET') {
    currentSentiment = Math.max(1.0, currentSentiment - 2.5);
  } else if (ball.event === 'SIX') {
    currentSentiment = Math.min(10.0, currentSentiment + 2.0);
  } else if (ball.event === 'FOUR') {
    currentSentiment = Math.min(10.0, currentSentiment + 1.0);
  } else {
    // Drift towards winProb
    const targetSentiment = (ball.winProb / 10);
    currentSentiment += (targetSentiment - currentSentiment) * 0.2; 
  }

  const scoreEl = document.getElementById('sentimentScore');
  const labelEl = document.getElementById('sentimentLabel');
  const fillEl = document.getElementById('sentimentFill');

  if (scoreEl && labelEl && fillEl) {
    const score = currentSentiment.toFixed(1);
    scoreEl.textContent = score;

    // Update gauge fill
    // Max dasharray = 263.89
    const offset = 263.89 - (currentSentiment / 10) * 263.89;
    fillEl.style.strokeDashoffset = offset;

    // Update label and color
    labelEl.className = 'status-label';
    if (currentSentiment < 4) {
      labelEl.textContent = 'Panic';
      labelEl.classList.add('status-panic');
    } else if (currentSentiment < 6) {
      labelEl.textContent = 'Nervous';
      labelEl.classList.add('status-nervous');
    } else if (currentSentiment < 8.5) {
      labelEl.textContent = 'Confident';
      labelEl.classList.add('status-confident');
    } else {
      labelEl.textContent = 'Dominating';
      labelEl.classList.add('status-dominating');
    }
  }

  // Update tweet count
  const tweetEl = document.getElementById('tweetCount');
  if (tweetEl) {
    const count = 12000 + state.currentBallIndex * 340;
    tweetEl.textContent = count > 1000 ? `${(count / 1000).toFixed(1)}K` : count;
  }

  // Update trending
  updateTrending(ball);

  // Redraw sentiment timeline
  drawSentimentTimeline();

  // Update fan reactions
  updateFanReactions(ball);
}

function updateTrending(ball) {
  const tags = document.getElementById('trendingTags');
  if (!tags) return;

  const trends = [
    { name: `#${ball.batterShort.replace(/\s/g, '')}`, vol: `${(8 + Math.random() * 12).toFixed(1)}K`, hot: true },
    { name: '#MIvRR', vol: `${(6 + Math.random() * 8).toFixed(1)}K`, hot: false },
    { name: '#IPL2025', vol: `${(5 + Math.random() * 5).toFixed(1)}K`, hot: false },
    { name: ball.event === 'SIX' ? '#MaximumSix' : ball.event === 'WICKET' ? '#Wicket' : '#CricketTwitter', vol: `${(3 + Math.random() * 5).toFixed(1)}K`, hot: false },
    { name: '#WhistlePodu', vol: `${(2 + Math.random() * 3).toFixed(1)}K`, hot: false },
  ];

  tags.innerHTML = trends.map((t, i) => `
    <div class="trend-tag ${t.hot ? 'trend-hot' : ''}">
      <span class="trend-rank">#${i + 1}</span>
      <span class="trend-name">${t.name}</span>
      <span class="trend-volume">${t.vol}</span>
    </div>
  `).join('');
}

function updateFanReactions(ball) {
  const list = document.getElementById('reactionList');
  if (!list) return;

  const miReactions = [
    `"${ball.batterShort} is absolutely KILLING IT! 🔥🐐 Let's gooo MI!"`,
    `"This is why we support MI! What a chase! 💙💪"`,
    `"${ball.batterShort} you beauty! Best in the world! 🎉"`,
    `"MI MI MI! The greatest franchise in cricket! 🏆"`,
    `"I'm crying real tears of joy right now 😭💙🏏"`,
  ];
  const rrReactions = [
    `"Why is ${ball.bowlerShort} still bowling?! Change the bowler! 😤"`,
    `"This is painful to watch. Come on RR, fight back! 😢"`,
    `"Sanju bhai please do something! We need wickets! 🙏"`,
    `"Our death bowling has been terrible tonight... 💔"`,
    `"I still believe! Halla Bol! 💗🏏"`,
  ];
  const neutralReactions = [
    `"What a game of cricket! T20 at its finest 📊🏏"`,
    `"The win probability chart is going crazy! Best match of IPL 2025!"`,
    `"${ball.batterShort} is playing one of the all-time great IPL innings right now."`,
  ];

  const reactions = [];
  if (ball.sentiment.mi > 60) {
    reactions.push({ avatar: '🟦', user: '@MIPaltan_Forever', text: miReactions[Math.floor(Math.random() * miReactions.length)], sentiment: 'sentiment-positive', label: 'Positive 🟢' });
  }
  if (ball.sentiment.rr > 50 || ball.event === 'WICKET') {
    reactions.push({ avatar: '🟪', user: '@RRFanArmy', text: ball.event === 'WICKET' ? `"YES! WICKET! Get in there! 🎉💗"` : rrReactions[Math.floor(Math.random() * rrReactions.length)], sentiment: ball.event === 'WICKET' ? 'sentiment-positive' : 'sentiment-negative', label: ball.event === 'WICKET' ? 'Positive 🟢' : 'Frustrated 🔴' });
  } else {
    reactions.push({ avatar: '🟪', user: '@HallaBol_RR', text: rrReactions[Math.floor(Math.random() * rrReactions.length)], sentiment: 'sentiment-negative', label: 'Frustrated 🔴' });
  }
  reactions.push({ avatar: '⬜', user: '@CricAnalyst_42', text: neutralReactions[Math.floor(Math.random() * neutralReactions.length)], sentiment: 'sentiment-neutral', label: 'Neutral ⚪' });

  list.innerHTML = reactions.map(r => `
    <div class="reaction-item">
      <div class="reaction-avatar">${r.avatar}</div>
      <div class="reaction-content">
        <span class="reaction-user">${r.user}</span>
        <p>${r.text}</p>
        <span class="reaction-sentiment ${r.sentiment}">${r.label}</span>
      </div>
    </div>
  `).join('');
}

// ── Helper to trigger animation ──
function triggerAnimation(element, animationClass) {
  element.classList.remove(animationClass);
  void element.offsetWidth; // trigger reflow
  element.classList.add(animationClass);
}

function updateSocialPosts(ball) {
  const runsNeeded = MATCH_CONFIG.target - state.score;
  const batter = state.batters[ball.batterShort];
  if (!batter) return;

  const sr = batter.balls > 0 ? ((batter.runs / batter.balls) * 100).toFixed(1) : '0.0';

  // Twitter post
  const twitterPost = document.getElementById('twitterText');
  if (twitterPost) {
    let tweetText = '';
    if (ball.event === 'WICKET') {
      tweetText = `BRO NO WAY 😭😭 ${ball.batterShort} IS GONE!! 💔 Huge moment in the match! ${ball.bowlerShort} you beauty! What a game! #MIvRR`;
    } else if (ball.event === 'SIX') {
      tweetText = `ARE YOU KIDDING ME?! 🤯 HUGE SIX BY ${ball.batterShort}! Ball is in orbit! 🚀 MI need ${runsNeeded} now! LFGGGG 🔥 #MIvRR #IPL2025`;
    } else if (ball.event === 'FOUR') {
      tweetText = `WHAT A SHOT! 😍 ${ball.batterShort} finds the gap! Beautiful timing. MI marching towards the total! 🏏💙 #MIvRR`;
    } else {
      tweetText = `Nervous energy here at Wankhede! 😬 MI ${state.score}/${state.wickets}, needing ${runsNeeded}. ${ball.batterShort} looking solid on ${batter.runs}*(${batter.balls}). Can they do it?! 🤞 #MIvRR #IPL2025`;
    }
    
    if (runsNeeded <= 0) {
       tweetText = `THEY'VE DONE IT!!! 🏆 MUMBAI INDIANS WIN AN ABSOLUTE THRILLER!! What a chase! Take a bow, ${ball.batterShort}! 💙🔥 #MIvRR #Champions`;
    }

    twitterPost.innerHTML = `
      <p>${tweetText}</p>
      <p class="post-hashtags">#MIvRR #IPL2025 #${ball.batterShort.replace(/\s/g, '')} #CricketTwitter</p>
    `;
    triggerAnimation(twitterPost, 'fade-in-up');
  }

  // Instagram post
  const instaPost = document.getElementById('instaText');
  if (instaPost) {
    let instaText = '';
    if (ball.event === 'WICKET') {
      instaText = `Heartbreak for MI fans! 💔 ${ball.batterShort} departs! Game wide open now! 😱`;
    } else if (ball.event === 'SIX') {
      instaText = `BOOM! 💥 ${ball.batterShort} unleashes the beast! 🦁 What a colossal hit into the stands!`;
    } else {
      instaText = `The tension is unreal! 🥵 Can MI chase down ${MATCH_CONFIG.target}? 💙🔥`;
    }

    if (runsNeeded <= 0) {
      instaText = `VICTORYYY! 🏆💙 The Mumbai Indians pull off a spectacular chase! What a night at the Wankhede! 🎉`;
    }

    instaPost.innerHTML = `
      <p>${instaText}</p>
      <p></p>
      <p>🏏 ${batter.name}: ${batter.runs}*(${batter.balls}) | SR: ${sr}</p>
      <p>🎯 Score: ${state.score}/${state.wickets} (${state.currentOver} ov)</p>
      <p>💪 ${runsNeeded > 0 ? `Need ${runsNeeded} to win!` : 'MATCH WON!'}</p>
      <p class="post-hashtags">#IPL #MumbaiIndians #RajasthanRoyals #Cricket #T20 #IPLScoutAI</p>
    `;
    triggerAnimation(instaPost, 'fade-in-up');
  }

  // WhatsApp post
  const whatsappPost = document.getElementById('whatsappText');
  if (whatsappPost) {
    let waText = '';
    if (ball.event === 'WICKET') {
      waText = `Bhaiii kya ho gaya ye 😭 ${ball.batterShort} out?! Match phas gaya ab lagta hai 😰`;
    } else if (ball.event === 'SIX') {
      waText = `BHAIIIII SIX MARAA!!! 🔥🔥🔥 ${ball.batterShort} OP bolte!!! Match apne haath mein hai guys let's gooo 🚀🚀🚀`;
    } else if (ball.event === 'FOUR') {
      waText = `Kadak shot bhai! 👌 Boundary aayi! Bas ab strike rotate karo aaram se ho jayega 😎`;
    } else {
      waText = `Score update: ${state.score}/${state.wickets}. ${runsNeeded} runs aur chahiye. Bhai thoda darr lag raha hai par ho jayega apna Hitman hai na 🤞💙`;
    }

    if (runsNeeded <= 0) {
      waText = `JEET GAYEEEE!!! 🏆🍾 Party time boys!! Kya mast chase tha yaar kasam se maza aa gaya! 💙🔥🥳`;
    }

    whatsappPost.innerHTML = `
      <p>${waText}</p>
    `;
    triggerAnimation(whatsappPost, 'fade-in-up');
  }
}

// ── Copy Button Logic ──
document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copyPostBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const activeTab = document.querySelector('.social-tab.active').getAttribute('data-platform');
      const activeTextContainer = document.querySelector(\`.social-post[data-platform="\${activeTab}"] .post-body-text\`);
      
      if (activeTextContainer) {
        // Get text content without HTML tags, formatting nicely
        let textToCopy = Array.from(activeTextContainer.querySelectorAll('p'))
          .map(p => p.textContent)
          .join('\\n');
        
        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalText = copyBtn.innerHTML;
          copyBtn.innerHTML = '✅ Copied!';
          setTimeout(() => {
            copyBtn.innerHTML = originalText;
          }, 2000);
        });
      }
    });
  }
});

function updateTimer() {
  const display = document.getElementById('timerDisplay');
  if (!display) return;
  const elapsed = (state.currentBallIndex + 1) * 3;
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  display.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// ── Canvas Drawing Functions ──

function updateProbExplanation() {
  const el = document.getElementById('probExplanation');
  if (!el) return;
  
  if (state.currentBallIndex < 0) {
    el.innerHTML = "Match starts. Win probability is closely contested.";
    return;
  }
  
  const currentBall = BALL_DATA[state.currentBallIndex];
  const currentProb = state.winProbHistory[state.winProbHistory.length - 1];
  const prevProb = state.winProbHistory.length > 1 ? state.winProbHistory[state.winProbHistory.length - 2] : {mi: 50, rr: 50};
  
  let diff = currentProb.mi - prevProb.mi;
  
  if (currentBall.event === 'WICKET') {
    el.className = 'prob-explanation momentum-rr';
    el.innerHTML = `<strong>Massive Shift!</strong> RR probability jumps to ${currentProb.rr}% after ${currentBall.bowlerShort} takes the crucial wicket of ${currentBall.batterShort}.`;
  } else if (currentBall.event === 'SIX' || currentBall.event === 'FOUR') {
    el.className = 'prob-explanation momentum-mi';
    el.innerHTML = `<strong>Momentum MI!</strong> MI probability jumps to ${currentProb.mi}% after ${currentBall.batterShort} hits a massive ${currentBall.event}.`;
  } else {
    if (diff > 0) {
      el.className = 'prob-explanation momentum-mi';
      el.innerHTML = `MI edges ahead to ${currentProb.mi}% with sensible batting.`;
    } else if (diff < 0) {
      el.className = 'prob-explanation momentum-rr';
      el.innerHTML = `Tight bowling by ${currentBall.bowlerShort} increases RR's chances to ${currentProb.rr}%.`;
    } else {
      if (currentProb.mi >= 50) {
        el.className = 'prob-explanation momentum-mi';
        el.innerHTML = `MI holds steady at ${currentProb.mi}%.`;
      } else {
        el.className = 'prob-explanation momentum-rr';
        el.innerHTML = `RR maintains advantage at ${currentProb.rr}%.`;
      }
    }
  }
}

function drawWinProbChart() {
  if (window.renderRechartsChart) {
    const momentumPoints = [];
    state.winProbHistory.forEach((h, i) => {
      if (i > 0 && i <= BALL_DATA.length) {
        const ball = BALL_DATA[i - 1];
        if (ball && (ball.event === 'WICKET' || ball.event === 'SIX')) {
           momentumPoints.push({
              over: h.over,
              mi: h.mi,
              isWicket: ball.event === 'WICKET'
           });
        }
      }
    });
    window.renderRechartsChart(state.winProbHistory, momentumPoints);
    updateProbExplanation();
  }
}

function drawWagonWheel() {
  const canvas = document.getElementById('wagonCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H / 2;
  const radius = Math.min(W, H) / 2 - 15;

  ctx.clearRect(0, 0, W, H);

  // Field background
  const fieldGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  fieldGrad.addColorStop(0, 'rgba(34, 87, 30, 0.25)');
  fieldGrad.addColorStop(0.6, 'rgba(34, 87, 30, 0.12)');
  fieldGrad.addColorStop(1, 'rgba(34, 87, 30, 0.04)');
  ctx.fillStyle = fieldGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  // Boundary circle
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Inner rings
  [0.33, 0.66].forEach(r => {
    ctx.beginPath();
    ctx.arc(cx, cy, radius * r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // Pitch rectangle
  const pitchW = 8;
  const pitchH = 30;
  ctx.fillStyle = 'rgba(210, 180, 120, 0.2)';
  ctx.fillRect(cx - pitchW / 2, cy - pitchH / 2, pitchW, pitchH);

  // Sector lines
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI / 4) * i;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Draw shots
  state.wagonWheelShots.forEach((shot, i) => {
    const endX = cx + Math.cos(shot.angle) * radius * shot.distance;
    const endY = cy + Math.sin(shot.angle) * radius * shot.distance;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(endX, endY);

    let color;
    let lineWidth;
    if (shot.event === 'SIX') {
      color = 'rgba(168, 85, 247, 0.6)';
      lineWidth = 2;
    } else if (shot.event === 'FOUR') {
      color = 'rgba(57, 255, 20, 0.5)';
      lineWidth = 1.8;
    } else {
      color = 'rgba(59, 130, 246, 0.3)';
      lineWidth = 1;
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    // Dot at end
    ctx.beginPath();
    ctx.arc(endX, endY, shot.event === 'SIX' ? 4 : shot.event === 'FOUR' ? 3 : 2, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  // Center batter position
  ctx.beginPath();
  ctx.arc(cx, cy, 3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();
}

function drawSentimentGauges(miPct, rrPct) {
  drawSingleGauge('miGauge', miPct, '#3b82f6', 'rgba(59, 130, 246, 0.3)');
  drawSingleGauge('cskGauge', rrPct, '#e84393', 'rgba(232, 67, 147, 0.3)');
}

function drawSingleGauge(canvasId, pct, color, glowColor) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H - 10;
  const radius = Math.min(W / 2, H) - 20;

  ctx.clearRect(0, 0, W, H);

  // Background arc
  ctx.beginPath();
  ctx.arc(cx, cy, radius, Math.PI, 2 * Math.PI);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Value arc
  const endAngle = Math.PI + (pct / 100) * Math.PI;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, Math.PI, endAngle);

  const grad = ctx.createLinearGradient(cx - radius, cy, cx + radius, cy);
  grad.addColorStop(0, color);
  grad.addColorStop(1, pct > 70 ? '#39ff14' : color);
  ctx.strokeStyle = grad;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 16;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Tick marks
  for (let i = 0; i <= 10; i++) {
    const angle = Math.PI + (i / 10) * Math.PI;
    const innerR = radius - 12;
    const outerR = radius + 12;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
    ctx.lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Needle
  const needleAngle = Math.PI + (pct / 100) * Math.PI;
  const needleLen = radius - 25;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(needleAngle) * needleLen, cy + Math.sin(needleAngle) * needleLen);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center dot
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();
}

function drawSentimentTimeline() {
  const canvas = document.getElementById('sentimentTimeline');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const padding = { top: 10, right: 10, bottom: 10, left: 10 };
  const chartW = W - padding.left - padding.right;
  const chartH = H - padding.top - padding.bottom;

  ctx.clearRect(0, 0, W, H);

  // Collect sentiment data from played balls
  const data = BALL_DATA.slice(0, state.currentBallIndex + 1)
    .filter(b => b.sentiment)
    .map(b => b.sentiment);

  if (data.length < 2) return;

  const xStep = chartW / (data.length - 1);

  // MI sentiment area fill
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top + chartH);
  data.forEach((d, i) => {
    const x = padding.left + i * xStep;
    const y = padding.top + chartH - (d.mi / 100) * chartH;
    ctx.lineTo(x, y);
  });
  ctx.lineTo(padding.left + (data.length - 1) * xStep, padding.top + chartH);
  ctx.closePath();
  const miGrad = ctx.createLinearGradient(0, padding.top, 0, H);
  miGrad.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
  miGrad.addColorStop(1, 'rgba(59, 130, 246, 0.01)');
  ctx.fillStyle = miGrad;
  ctx.fill();

  // MI line
  ctx.beginPath();
  data.forEach((d, i) => {
    const x = padding.left + i * xStep;
    const y = padding.top + chartH - (d.mi / 100) * chartH;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // RR line
  ctx.beginPath();
  data.forEach((d, i) => {
    const x = padding.left + i * xStep;
    const y = padding.top + chartH - (d.rr / 100) * chartH;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#e84393';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

// ── Navigation ──
function setupNavigation() {
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const section = link.getAttribute('data-section');
      const target = document.getElementById(section);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Flash highlight
        target.classList.add('card-highlight');
        setTimeout(() => target.classList.remove('card-highlight'), 2000);
      }
    });
  });

  // Scroll spy
  const sections = document.querySelectorAll('.card[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}

// ── Strategy Toggle ──
function setupStrategyToggle() {
  const toggle = document.getElementById('strategyToggle');
  if (!toggle) return;

  toggle.addEventListener('click', (e) => {
    const btn = e.target.closest('.strat-btn');
    if (!btn) return;

    toggle.querySelectorAll('.strat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const team = btn.dataset.team;
    document.getElementById('battingStrategy').classList.toggle('active', team === 'batting');
    document.getElementById('bowlingStrategy').classList.toggle('active', team === 'bowling');
  });
}

// ── Social Tabs ──
function setupSocialTabs() {
  const tabs = document.getElementById('socialTabs');
  if (!tabs) return;

  tabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.social-tab');
    if (!tab) return;

    tabs.querySelectorAll('.social-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const platform = tab.dataset.platform;
    document.querySelectorAll('.social-post').forEach(p => {
      p.classList.toggle('active', p.dataset.platform === platform);
    });
  });

  // Regenerate buttons
  document.querySelectorAll('.generate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
          <path d="M3 3v5h5"/>
        </svg>
        Generating...
      `;
      setTimeout(() => {
        btn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Generated!
        `;
        setTimeout(() => {
          btn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            Regenerate Post
          `;
        }, 1500);
      }, 1200);
    });
  });
}

// ── Copy Button ──
function setupCopyButton() {
  const btn = document.getElementById('copyPostBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const activePost = document.querySelector('.social-post.active .post-body-text');
    if (activePost) {
      const text = activePost.innerText;
      navigator.clipboard.writeText(text).then(() => {
        btn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Copied!
        `;
        setTimeout(() => {
          btn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            Copy to Clipboard
          `;
        }, 2000);
      });
    }
  });
}

// ── Refresh Button ──
function setupRefreshButton() {
  const btn = document.getElementById('refreshBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    btn.querySelector('svg').style.animation = 'spin 0.6s ease';
    setTimeout(() => {
      btn.querySelector('svg').style.animation = '';
    }, 600);
  });
}

// ── Add spin animation for regenerate ──
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .spin {
    animation: spin 1s linear infinite;
  }
`;
document.head.appendChild(styleSheet);

// ── Clear initial static content ──
function clearInitialContent() {
  // Clear existing commentary
  const feed = document.getElementById('commentaryFeed');
  if (feed) feed.innerHTML = '';

  // Clear existing ball timeline
  const timeline = document.getElementById('ballTimeline');
  if (timeline) timeline.innerHTML = '';

  // Clear moments
  const moments = document.querySelector('.moments-list');
  if (moments) moments.innerHTML = '';

  // Update gauge labels
  const gaugeLabels = document.querySelectorAll('.gauge-label');
  if (gaugeLabels[0]) gaugeLabels[0].textContent = 'Mumbai Indians';
  if (gaugeLabels[1]) gaugeLabels[1].textContent = 'Rajasthan Royals';
}

// ══════════════════════════════════════════════
// ── PERSONA COMMENTARY GENERATOR ENGINE ──
// ══════════════════════════════════════════════

const PERSONA_DESCRIPTIONS = {
  harsha: 'Poetic • Analytical • Classy — The voice of Indian cricket',
  twitter: 'Meme-heavy • Chaotic • Emotional — Cricket Twitter unleashed',
  mumbai: 'Hinglish • Tapori Style • Energetic — Mumbai ka asli commentary',
};

// ── Setup Persona Toggle ──
function setupPersonaToggle() {
  const bar = document.getElementById('personaToggleBar');
  if (!bar) return;

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.persona-btn');
    if (!btn) return;

    const persona = btn.dataset.persona;
    if (persona === state.activePersona) return;

    // Update active button
    bar.querySelectorAll('.persona-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update state
    state.activePersona = persona;

    // Update description
    const descText = document.getElementById('personaDescText');
    if (descText) descText.textContent = PERSONA_DESCRIPTIONS[persona];

    // Re-render ALL existing commentary items with new persona
    regenerateAllCommentary();
  });
}

// ── Regenerate all commentary with current persona ──
function regenerateAllCommentary() {
  const feed = document.getElementById('commentaryFeed');
  if (!feed) return;

  const persona = state.activePersona;

  // Add switching animation class
  feed.classList.add('persona-switching');

  const items = feed.querySelectorAll('.commentary-item');
  items.forEach((item, i) => {
    const ballIndex = parseInt(item.dataset.ballIndex);
    if (isNaN(ballIndex) || !BALL_DATA[ballIndex]) return;

    const ball = BALL_DATA[ballIndex];
    const generatedText = generatePersonaCommentary(ball, persona);

    // Update classes
    item.className = item.className
      .replace(/persona-\w+/g, '')
      .replace(/commentary-highlight/g, '')
      .trim();
    item.classList.add(`persona-${persona}`);
    if (ball.event === 'SIX') item.classList.add('commentary-highlight');

    // Update commentary text
    const p = item.querySelector('.commentary-content > p');
    if (p) p.textContent = generatedText;

    // Update insight
    const insight = item.querySelector('.ai-insight');
    if (insight && ball.aiInsight) {
      const insightLabels = { harsha: "Harsha's Take", twitter: '🔥 Hot Take', mumbai: 'Bhai ka Gyaan' };
      const personaInsight = generatePersonaInsight(ball, persona);
      insight.className = `ai-insight insight-${persona}`;
      const span = insight.querySelector('span');
      if (span) span.innerHTML = `<strong>${insightLabels[persona]}:</strong> ${personaInsight}`;
    }

    // Stagger animation
    item.style.animationDelay = `${i * 0.04}s`;
  });

  setTimeout(() => feed.classList.remove('persona-switching'), 600);
}

// ══════════════════════════════════════════════
// ── HARSHA BHOGLE PERSONA ──
// Poetic, analytical, classy, measured
// ══════════════════════════════════════════════

const HARSHA_TEMPLATES = {
  SIX: [
    (b) => `And ${b.batter} decides the ball doesn't deserve to stay on the ground. A magnificent hit — ${b.bowler} will want to forget that delivery. There's timing, and then there's what ${b.batterShort} just did.`,
    (b) => `That is the shot of someone in complete control of his craft. ${b.batter} picks the length early, gets underneath it, and sends it soaring. The crowd noise tells you everything — this is special.`,
    (b) => `You know what separates the great from the good? Intent married to execution. ${b.batterShort} just showed us both in one swing. ${b.bowlerShort} had no answer to that.`,
    (b) => `When ${b.batter} walks out to bat, the ground itself seems to hold its breath. And then he does THIS. Over the ropes, into the stands, into the memory of everyone watching.`,
    (b) => `Cricket, at its best, is art. And ${b.batterShort} just painted the Sistine Chapel ceiling with that six off ${b.bowlerShort}. The balance, the power, the sheer audacity — magnificent.`,
    (b) => `There are sixes, and then there are sixes that make you put your coffee down and applaud. ${b.batter} has just given us the latter. ${b.bowlerShort} will be replaying that in his sleep.`,
  ],
  FOUR: [
    (b) => `Exquisitely placed by ${b.batter}. The ball was good, the shot was better. That's the difference between a good player and a great one — the ability to find gaps that don't seem to exist.`,
    (b) => `${b.batterShort} unfurls a gorgeous stroke through the off side. There is an elegance to ${b.batter}'s batting that is almost poetic. The ball raced to the boundary before the fielder even moved.`,
    (b) => `That's classical batsmanship from ${b.batterShort}. Head still, weight transferring, the bat coming down like a pendulum. ${b.bowlerShort} bowled a decent ball — it just met a better shot.`,
    (b) => `Four runs, but it's worth so much more for the confidence it brings. ${b.batter} is starting to find his rhythm against ${b.bowlerShort}, and that's a dangerous sign for the bowling side.`,
    (b) => `You can set fields for talent, but you cannot set fields for timing. ${b.batterShort} proves that again — piercing the gap with surgical precision.`,
  ],
  WICKET: [
    (b) => `And that's the dagger. ${b.batter} departs, and the dressing room will feel that one. In the grand theatre of this chase, the plot just thickened considerably. ${b.bowlerShort} will feel he's earned that — and he has.`,
    (b) => `The game of cricket is about moments, and ${b.bowler} just seized one. ${b.batterShort} walks back knowing this one got away. The balance of this match has shifted.`,
    (b) => `That's the beauty and the cruelty of this game in one delivery. ${b.batter} was looking so good, but one mistake is all it takes. ${b.bowlerShort} punished the error ruthlessly.`,
    (b) => `They say form is temporary but class is permanent. Well, ${b.bowler} has just reminded ${b.batterShort} that even class can't save you from a perfect delivery. What a ball.`,
    (b) => `The crowd falls silent. ${b.batter} looks up, knowing the walk back will feel longer than usual. This is test-match drama inside a T20, and ${b.bowlerShort} is the protagonist.`,
  ],
  DOT: [
    (b) => `Good ball, well left. ${b.bowlerShort} is asking questions that ${b.batterShort} is wise not to answer. In T20 cricket, dot balls are pressure — they're the silent assassins.`,
    (b) => `No run. And sometimes, the absence of scoring is the most telling story. ${b.bowler} continues to probe, and ${b.batterShort} shows the patience that separates the truly great.`,
    (b) => `Dot ball. ${b.bowlerShort} will clap his hands and reset. That's one less ball for the batting side — in a chase like this, each dot weighs heavier than the last.`,
    (b) => `Nothing doing off that one. The battle between ${b.batterShort} and ${b.bowlerShort} is like a chess match played at express pace. This time, the bowler wins the point.`,
  ],
  SINGLE: [
    (b) => `Smart cricket from ${b.batterShort}. Rotating the strike is an underrated art, and ${b.batter} does it with the ease of someone who has chased a thousand totals.`,
    (b) => `One run taken. In the narrative of this innings, the singles are the punctuation — they keep the sentence flowing. ${b.batterShort} keeps the scoreboard ticking.`,
    (b) => `Nudged away for one. Sometimes the smartest shot is the quietest one. ${b.batter} knows that not every ball needs to be treated with violence.`,
  ],
  TWO: [
    (b) => `Good running between the wickets — two taken. The partnership between these two is about more than runs; it's about intent, communication, and trust. ${b.batterShort} shows all three.`,
    (b) => `They come back for two, and that's smart cricket. The urgency in the running tells you ${b.batter} knows exactly what the equation demands.`,
    (b) => `Two runs, earned through placement and hustle. ${b.batterShort} and his partner turn the strike over, keeping the bowler guessing.`,
  ],
};

// ══════════════════════════════════════════════
// ── TWITTER FAN PERSONA ──
// Meme-heavy, chaotic, all-caps, emotional
// ══════════════════════════════════════════════

const TWITTER_TEMPLATES = {
  SIX: [
    (b) => `${b.batterShort.toUpperCase()} JUST SENT THAT BALL TO ANOTHER DIMENSION 😭😭😭 BRO IS NOT REAL!!! THAT'S NOT A CRICKET SHOT THAT'S A WAR CRIME 💀🔥🔥🔥 #${b.batterShort.replace(/\s/g,'')}IsTheGOAT`,
    (b) => `SEEEEEEX!!! 🚀🚀🚀 ${b.batterShort} woke up and chose VIOLENCE against ${b.bowlerShort}!! That ball has left the stadium, the city, and probably the country tbh 💀💀 I'M SHAKING RN`,
    (b) => `NAH WHAT IS ${b.batterShort.toUpperCase()} ON???? 😭😭 This man just deleted ${b.bowlerShort} from the game!! INJECT THIS INTO MY VEINS 💉🔥 IPL IS THE GREATEST THING EVER CREATED`,
    (b) => `bro ${b.batterShort} just hit that so hard my TV screen cracked 💀💀💀 ${b.bowlerShort} should genuinely consider retirement after that. WHAT. A. HIT. 🏏⚡ #IPL2025`,
    (b) => `STOP THE COUNT!! ${b.batterShort} HAS DONE IT AGAIN!! 🐐🐐🐐 ${b.bowlerShort} in shambles rn fr fr!! That six went to the moon and back!! THE KING 👑🔥`,
    (b) => `i literally just jumped off my couch 😭😭 ${b.batterShort.toUpperCase()} WHAT WAS THAT?! that ball hasn't landed yet and honestly it might never #CricketTwitter #Unreal`,
  ],
  FOUR: [
    (b) => `${b.batterShort} SAID "BOUNDARY GO BRRRRR" 😤🔥🔥 ${b.bowlerShort} is being BULLIED rn and I'm HERE for it!! FOUR RUNS GET INNN 💪💪`,
    (b) => `that shot by ${b.batterShort} was so clean my screen just buffered 💀 ${b.bowlerShort} is bowling like he WANTS to get hit lmao FOUR!! #MIvRR`,
    (b) => `FILTHY shot from ${b.batterShort} 🥵🔥 imagine being ${b.bowlerShort} rn, couldn't be me honestly. Boundary treatment all day!! 4️⃣`,
    (b) => `${b.batterShort} just played that like it was a gully cricket tennis ball 😭😭 FOUR MORE!! ${b.bowlerShort} punching air rn fr fr 💀`,
    (b) => `SHOTTTTT 🏏🔥🔥 ${b.batterShort} waking up!! ${b.bowlerShort} should call an ambulance — but not for ${b.batterShort} 💀💀 FOUR!!`,
  ],
  WICKET: [
    (b) => `LMAOOOOO ${b.batterShort} IS GONE 😭😭😭 ${b.bowlerShort} said "get out of my face" and MEAN IT!! That wicket just gave me trust issues!! THE SCENES!! 💀🔥`,
    (b) => `RIP ${b.batterShort}'s innings 🪦🪦🪦 ${b.bowlerShort} just committed a MURDER on live TV and we all watched!! I'M SCREAMING!! #Wicket #GameChanger`,
    (b) => `OUTTTTT!! ${b.batterShort} WALKS BACK!! 😱😱 My timeline is going to EXPLODE rn!! ${b.bowlerShort} YOU ABSOLUTE DEMON!! 👹🔥 This match is UNHINGED`,
    (b) => `${b.bowlerShort} ENDS ${b.batterShort}!!! 💀💀 bro just rattled the stumps/caught/whatever I DON'T CARE WE GOT A WICKET LET'S GOOOOO 🎉🎉`,
    (b) => `WICKET WICKET WICKET!! 😭 ${b.batterShort} gone!! Twitter meltdown in 3... 2... 1... ${b.bowlerShort} supremacy!! That's why we TWEET at 2 AM!! 🏏💥`,
  ],
  DOT: [
    (b) => `dot ball and honestly ${b.batterShort} should be ASHAMED 😤 ${b.bowlerShort} is bowling FIRE rn!! The pressure is REAL!! 😰`,
    (b) => `0️⃣ zero zilch nada nothing!! ${b.bowlerShort} said NO RUNS FOR YOU TODAY!! ${b.batterShort} left looking like 🤡 lmaoooo`,
    (b) => `another dot ball... my heart can't take this match fr fr 😭 ${b.batterShort} pls do something I'm BEGGING #Nervous`,
    (b) => `DOT. ${b.bowlerShort} is cooking!! 🧑‍🍳🔥 ${b.batterShort} can't even score off this guy!! THE PRESSURE COOKER IS ON!!`,
  ],
  SINGLE: [
    (b) => `1 run 🏃‍♂️ okay at least ${b.batterShort} remembered how to hold a bat lol. Keep it moving!! Every run counts!! 💪`,
    (b) => `single taken yawn 🥱 but hey at least the scoreboard moved!! ${b.batterShort} doing the basics!! Respect the grind!! 🫡`,
    (b) => `1️⃣ run!! ${b.batterShort} rotating strike like a good boy!! Smart cricket or boring cricket?? YOU DECIDE!! 🤔🏏`,
  ],
  TWO: [
    (b) => `RUNNING BETWEEN THE WICKETS >> 🏃🏃 ${b.batterShort} said cardio is important!! Two runs and the equation gets easier!! LFG!! 💪`,
    (b) => `2 runs!! ${b.batterShort} showing those legs!! These two are HUSTLING rn and I'm living for it!! 🔥🏏`,
    (b) => `two taken and honestly the RUNNING in this partnership is elite 🏃‍♂️💨 ${b.batterShort} to ${b.bowlerShort}: "I'll take those thanks" 😂`,
  ],
};

// ══════════════════════════════════════════════
// ── MUMBAI LOCAL PERSONA ──
// Hinglish, tapori style, Mumbai slang
// ══════════════════════════════════════════════

const MUMBAI_TEMPLATES = {
  SIX: [
    (b) => `AREY BAPRE!! 😱🔥 ${b.batterShort} ne toh ${b.bowlerShort} ko seedha Virar bhej diya!! Ball abhi tak gir nahi aayi bhai!! CHHAKKA!! Wankhede mein toh EARTHQUAKE aa gaya!! 🚂💥`,
    (b) => `KYA MAARA BHAI!! ${b.batterShort} ne toh ${b.bowlerShort} ki dukaan band kar di!! 😂🔥 Itna bada six dekh ke chai wala bhi naach raha hai!! MUMBAI STYLE mein dhamaaka!! 💣`,
    (b) => `Aye ${b.bowlerShort}! Tujhe kya lagta tha? ${b.batterShort} koi normal player hai?! BHAI YE TOH HITMAN HAI!! Six gaya seedha station ke paar!! 🚂🔥🔥 Ekdum SOLID!!`,
    (b) => `AREEEE CHHOD NA!! 💀💀 ${b.batterShort} ne toh ball ko passport de diya bhai!! ${b.bowlerShort} bas dekh raha hai!! Wankhede mein toh PAISA VASOOL scene!! Kya baat kya baat!! 🎉`,
    (b) => `BHAI BHAI BHAI!! ${b.batterShort} ke haath mein bat nahi bazooka hai!! ${b.bowlerShort} ki bowling utha ke phenk di!! 😭🔥 Ye dekh ke Juhu Beach pe bhi log naach rahe honge!!`,
    (b) => `${b.batterShort} ne ball ko aise maara jaise vada pav ko bite karta hai — FULL POWER!! 🔥😂 ${b.bowlerShort} ekdum blank hogaya!! MUMBAI KA RAJA!!`,
  ],
  FOUR: [
    (b) => `SHOT BHIDU!! 🏏🔥 ${b.batterShort} ne ${b.bowlerShort} ko line pe maara! Ball seedha boundary tak bhaagi jaise local train mein seat milne ka chance! CHAAR RUN bhai!! 4️⃣`,
    (b) => `Kya placement hai ${b.batterShort} ka!! Fielder toh bas dekh raha hai jaise signal pe khada auto!! 😂🔥 FOUR!! ${b.bowlerShort} ko samajh nahi aa raha kya hua!!`,
    (b) => `Aye ${b.batterShort} BOSS!! 👑 Itna acha shot maara ki TV pe bhi replay 5 baar dikha rahe!! ${b.bowlerShort} ki bowling toh vada pav se bhi flat hai!! BOUNDARY!! 🔥`,
    (b) => `EKDUM JHAKAAS shot!! ${b.batterShort} ne toh ${b.bowlerShort} ko cover drive mein dhoya!! Ball boundary pe ja ke relax kar rahi hai!! 😂🏏 CHAAR AUR!!`,
    (b) => `${b.batterShort} ka bat bol raha hai — "main hoon na!" 💪🔥 FOUR!! ${b.bowlerShort} apna sar pakad raha hai!! Tapori batting at its BEST!!`,
  ],
  WICKET: [
    (b) => `GAYA!! GAYA!! ${b.batterShort} GAYA RE BABA!! 😱 ${b.bowlerShort} ne toh uski chutti kar di!! OUT!! Jaise Borivali se last local miss ho gayi — GAME OVER for ${b.batterShort}!! 🪦💀`,
    (b) => `AREY NAHI YAAR!! 😭😭 ${b.batterShort} out hogaya!! ${b.bowlerShort} ne kya delivery daali bhai — ekdum VAAT laga di!! Ab pavilion mein ja ke chai pi bhai!! ☕💔`,
    (b) => `${b.bowlerShort} ZINDABAD!! 🎉🔥 ${b.batterShort} ko toh seedha ghar bhej diya!! Wicket giri hai aur ${b.bowlerShort} ka celebration dekh — jaise Dahi Handi jeet liya!! MAST!!`,
    (b) => `OUT BHIDU!! ${b.batterShort} ka kaam tamaam!! ${b.bowlerShort} ne delivery aise daali jaise Dadar station pe bhaag ke train pakadta hai — PERFECT timing!! 💀🏏`,
    (b) => `BAS HO GAYA ${b.batterShort}!! ${b.bowlerShort} bole — "apun idhar hai" aur DHICHKYAAON!! 💥 Wicket!! Ab match mein TWIST aa gaya hai bhai!!`,
  ],
  DOT: [
    (b) => `Arre ${b.batterShort}! Kuch toh kar bhai!! 😤 Dot ball aa gayi!! ${b.bowlerShort} bol raha hai "yahan se kuch nahi milega!" Jaise auto wala meter nahi chalata!! 🛺`,
    (b) => `ZERO!! Goose egg!! ${b.bowlerShort} ne ${b.batterShort} ko ekdum pataka bana diya — awaaz bahut, run nahi!! 😂 Pressure badh rahi hai bhai!!`,
    (b) => `Dot ball bhai!! ${b.bowlerShort} bowling kar raha hai jaise apni building ka security guard — KUCH nahi jaane de raha!! ${b.batterShort} pareshan!! 😰`,
    (b) => `${b.bowlerShort} bol raha hai — "idhar se koi nahi jaayega bina toll ke!" 😂 Dot ball!! ${b.batterShort} ko kuch samajh nahi aa raha!!`,
  ],
  SINGLE: [
    (b) => `EK RUN le liya ${b.batterShort} ne!! 🏃 Chal beta chal, thoda scoreboard hilao!! Jaise local mein ek seat shift hota hai — adjust karo!! 🚂`,
    (b) => `Single bhidu!! ${b.batterShort} ne nudge kiya aur bhaga!! Running between wickets — jaise Churchgate pe platform change karta hai!! 🏃🔥`,
    (b) => `1 run!! ${b.batterShort} bol raha hai — "thoda thoda karke bahut hota hai!" Smart cricket bhai!! Chal aage badh!! 💪`,
  ],
  TWO: [
    (b) => `DO RUN LE LIYE!! 🏃🏃 ${b.batterShort} aur uska partner bhag rahe hain jaise BEST bus pakadni hai!! Running ekdum SOLID!! 💪🔥`,
    (b) => `Two taken bhidu!! ${b.batterShort} ki running dekh ke lagta hai ki ye bande ne local train mein practice kiya hai!! 🚂💨 Fast fast!!`,
    (b) => `DON!! 2 runs!! ${b.batterShort} bol raha hai — "ek se kya hoga, do le lete hain!" 😂 Sharp running bhai!! Scoreboard CHALU!!`,
  ],
};

// ── Commentary Generator Function ──
function generatePersonaCommentary(ball, persona) {
  const templates = {
    harsha: HARSHA_TEMPLATES,
    twitter: TWITTER_TEMPLATES,
    mumbai: MUMBAI_TEMPLATES,
  };

  const t = templates[persona];
  if (!t) return ball.commentary;

  const eventTemplates = t[ball.event];
  if (!eventTemplates || eventTemplates.length === 0) return ball.commentary;

  // Use ball index as seed for consistent randomness per ball
  const idx = state.currentBallIndex !== undefined
    ? state.currentBallIndex % eventTemplates.length
    : Math.floor(Math.random() * eventTemplates.length);

  return eventTemplates[idx](ball);
}

// ── Persona-specific Insight Generator ──
function generatePersonaInsight(ball, persona) {
  if (!ball.aiInsight) return '';

  switch (persona) {
    case 'harsha':
      return ball.aiInsight; // Harsha's insights are already analytical

    case 'twitter': {
      // Convert insight to Twitter-speak
      const twitterInsights = [
        `STAT ALERT 🚨 ${ball.aiInsight} and honestly this is why CRICKET > EVERYTHING 📊🔥`,
        `bro did you know?? ${ball.aiInsight} I LOVE STATS TWITTER 🤓📈`,
        `THE NUMBERS DON'T LIE 📊 ${ball.aiInsight} THIS IS INSANE 😭`,
        `nerds assemble 🤓: ${ball.aiInsight} — stats don't miss fr fr 🎯`,
      ];
      return twitterInsights[Math.floor(Math.random() * twitterInsights.length)];
    }

    case 'mumbai': {
      // Convert insight to Hinglish
      const mumbaiInsights = [
        `Bhai sun! ${ball.aiInsight} — ye data dekh ke toh Dadar ke statistician bhi hairaan hai! 📊🔥`,
        `Arre sunn na! ${ball.aiInsight} — ye toh ekdum SOLID information hai bhidu! 🏏`,
        `Gyaan pe dhyan de! ${ball.aiInsight} — stats bolte hain ki asli game yahaan hai! 💪📈`,
        `Number game bhai! ${ball.aiInsight} — ye figure dekh ke koi bhi paagal ho jaaye! 😱📊`,
      ];
      return mumbaiInsights[Math.floor(Math.random() * mumbaiInsights.length)];
    }

    default:
      return ball.aiInsight;
  }
}

// ── Boot ──
document.addEventListener('DOMContentLoaded', () => {
  clearInitialContent();
  init();
});
