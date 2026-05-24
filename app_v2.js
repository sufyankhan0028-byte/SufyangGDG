// ── V2 AI Copilot Frontend Engine ──
// Connects to the Node.js backend and injects data into the Tailwind UI

const socket = io('http://localhost:5000');

console.log('[IPL Scout V2] Initializing connection to backend...');

// DOM Nodes
const nodes = {
    scoreTarget: document.getElementById('v2Score'),
    over: document.getElementById('v2Over'),
    commentaryFeed: document.getElementById('v2CommentaryFeed'),
    strategyFeed: document.getElementById('v2StrategyFeed'),
    sentimentScore: document.getElementById('v2SentimentScore')
};

// Listen for connection
socket.on('connect', () => {
    console.log('[IPL Scout V2] Connected to live backend simulation!');
    if (nodes.commentaryFeed) {
        nodes.commentaryFeed.innerHTML = `
            <div class="p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm flex items-center gap-2">
                <div class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                Connection established. Awaiting match updates...
            </div>
        `;
    }
});

// Listen for live match updates
socket.on('matchUpdate', (payload) => {
    console.log('[IPL Scout V2] Incoming Payload:', payload);

    // 1. Update Score & Over
    if (nodes.scoreTarget && payload.results.stats) {
        nodes.scoreTarget.innerText = `${payload.results.stats.score}/${payload.results.stats.wickets}`;
    }
    if (nodes.over) {
        nodes.over.innerText = payload.over;
    }

    // 2. Update Commentary Feed (AI Copilot)
    if (nodes.commentaryFeed && payload.results.commentary) {
        const commObj = payload.results.commentary;
        
        // Define color based on event type
        let borderClass = 'border-slate-700';
        let bgClass = 'bg-slate-800/40';
        let textClass = 'text-slate-300';
        
        if (payload.event === 'WICKET') {
            borderClass = 'border-red-500/50';
            bgClass = 'bg-red-500/10';
        } else if (payload.event === 'SIX' || payload.event === 'FOUR') {
            borderClass = 'border-blue-500/50';
            bgClass = 'bg-blue-500/10';
        }

        const html = `
            <div class="p-4 rounded-xl border ${borderClass} ${bgClass} shadow-glow transform transition-all duration-300 ease-out translate-y-0 opacity-100">
                <div class="flex items-center gap-3 mb-2">
                    <span class="px-2 py-0.5 rounded text-xs font-bold font-mono bg-slate-900 text-slate-400 border border-white/5">Ov ${payload.over}</span>
                    <span class="text-xs font-bold uppercase tracking-wider text-slate-500">${payload.event}</span>
                </div>
                <p class="${textClass} text-sm leading-relaxed">${commObj.commentary}</p>
                ${commObj.aiInsight ? `
                    <div class="mt-3 p-2 rounded-lg bg-blue-500/10 border-l-2 border-blue-400 text-xs text-blue-300">
                        <span class="font-bold mr-1">AI INSIGHT:</span> ${commObj.aiInsight}
                    </div>
                ` : ''}
            </div>
        `;
        
        nodes.commentaryFeed.insertAdjacentHTML('afterbegin', html);
    }

    // 3. Update Strategy Advisor
    if (nodes.strategyFeed && payload.results.strategy) {
        const stratObj = payload.results.strategy;
        nodes.strategyFeed.innerHTML = `
            <div class="bg-slate-800/50 rounded-xl p-4 border border-white/5 shadow-glow mb-3">
                <div class="text-xs text-slate-400 uppercase tracking-wider mb-1">Required Run Rate</div>
                <div class="text-2xl font-mono font-bold text-cyan-400">${stratObj.requiredRate}</div>
            </div>
            
            <div class="bg-gradient-to-r from-blue-900/40 to-transparent border-l-2 border-blue-500 rounded-r-lg p-3 text-sm text-slate-300">
                MI needs <span class="font-bold text-white">${stratObj.runsNeeded}</span> runs from <span class="font-bold text-white">${stratObj.ballsRemaining}</span> balls.
            </div>
        `;
    }

    // 4. Update Sentiment Radar
    if (nodes.sentimentScore && payload.results.social) {
        const score = parseFloat(payload.results.social.sentimentScore);
        nodes.sentimentScore.innerText = score.toFixed(1);
        
        // Dynamic color based on sentiment
        if (score < 4.0) {
            nodes.sentimentScore.className = "text-5xl font-black font-mono text-red-500 mb-2 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]";
        } else if (score < 6.0) {
            nodes.sentimentScore.className = "text-5xl font-black font-mono text-amber-500 mb-2 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]";
        } else if (score < 8.5) {
            nodes.sentimentScore.className = "text-5xl font-black font-mono text-blue-400 mb-2 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]";
        } else {
            nodes.sentimentScore.className = "text-5xl font-black font-mono text-green-400 mb-2 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]";
        }
    }
});
