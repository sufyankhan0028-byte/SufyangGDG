const { MATCH_CONFIG, BALL_DATA } = require('../data/matchData');
const { processBallEvent } = require('./orchestrator');

class ReplayEngine {
  constructor(io) {
    this.io = io;
    this.currentBallIndex = -1;
    this.intervalId = null;
    this.isPlaying = false;
  }

  start() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    console.log('[ReplayEngine] Starting match replay simulation...');

    // Play first ball immediately
    this.playNextBall();

    this.intervalId = setInterval(() => {
      if (this.currentBallIndex >= BALL_DATA.length - 1) {
        this.stop();
        return;
      }
      this.playNextBall();
    }, MATCH_CONFIG.replayIntervalMs);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    console.log('[ReplayEngine] Match replay complete or stopped.');
  }

  async playNextBall() {
    this.currentBallIndex++;
    
    if (this.currentBallIndex >= BALL_DATA.length) {
      this.stop();
      return;
    }

    const ball = BALL_DATA[this.currentBallIndex];
    console.log(`[ReplayEngine] Processing Ball ${this.currentBallIndex}: Over ${ball.over} - ${ball.event}`);

    // Process through Orchestrator
    const payload = await processBallEvent(ball, this.currentBallIndex);

    // Broadcast the aggregated payload to all connected clients
    this.io.emit('matchUpdate', payload);
  }

  reset() {
    this.stop();
    this.currentBallIndex = -1;
    console.log('[ReplayEngine] Engine reset.');
  }
}

module.exports = ReplayEngine;
