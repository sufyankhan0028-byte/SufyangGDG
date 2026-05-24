// ── Socket.io Client Connection ──
// Connect to the backend simulation running on port 5000
const socket = io('http://localhost:5000');

console.log('[Socket.io] Connecting to IPL Scout AI Backend...');

socket.on('connect', () => {
    console.log('[Socket.io] Successfully connected to the backend simulation server.');
});

// Listen for the live match update event
socket.on('matchUpdate', (payload) => {
    console.log('[Socket.io] Received match update:', payload);

    // Update Score
    const scoreEl = document.getElementById('score');
    if (scoreEl && payload.results.stats) {
        scoreEl.innerText = `${payload.results.stats.score}/${payload.results.stats.wickets}`;
    }

    // Update Over
    const overEl = document.getElementById('over');
    if (overEl) {
        overEl.innerText = payload.over;
    }

    // Update Commentary
    const commentaryEl = document.getElementById('commentary');
    if (commentaryEl && payload.results.commentary) {
        // Appending the latest commentary to the top of the container
        const commHTML = `
            <div class="comm-item">
                <strong>${payload.over}</strong> - ${payload.results.commentary.commentary}
            </div>
        `;
        commentaryEl.insertAdjacentHTML('afterbegin', commHTML);
    }

    // Update Win Probability
    const probEl = document.getElementById('probability');
    if (probEl && payload.results.stats) {
        probEl.innerText = `MI: ${payload.results.stats.winProb}% | RR: ${100 - payload.results.stats.winProb}%`;
    }

    // Update Sentiment Gauge
    const sentimentEl = document.getElementById('sentiment');
    if (sentimentEl && payload.results.social) {
        sentimentEl.innerText = `${payload.results.social.sentimentScore} / 10`;
    }
});

socket.on('disconnect', () => {
    console.log('[Socket.io] Disconnected from backend server.');
});
