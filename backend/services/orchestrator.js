const { MATCH_CONFIG } = require('../data/matchData');

// Simulated state variables to keep track over time
let currentSentiment = 5.0;

/**
 * The orchestrator manages parallel execution of multiple AI agents.
 * It takes a ball event, runs it through all agents, and aggregates the results.
 */
async function processBallEvent(ball, currentBallIndex) {
  // Simulate Parallel AI Agents
  const statsAgent = async () => {
    await new Promise(resolve => setTimeout(resolve, 40));
    return { 
      status: 'stats_updated', 
      winProb: ball.winProb,
      score: ball.totalScore,
      wickets: ball.wickets,
      over: ball.over
    };
  };

  const commsAgent = async () => {
    await new Promise(resolve => setTimeout(resolve, 70));
    return { 
      status: 'comms_generated', 
      commentary: ball.commentary,
      aiInsight: ball.aiInsight
    };
  };

  const strategyAgent = async () => {
    await new Promise(resolve => setTimeout(resolve, 110));
    // Simulate generating strategy recommendations based on match context
    const runsNeeded = MATCH_CONFIG.target - ball.totalScore;
    const ballsRemaining = 120 - Math.floor(parseFloat(ball.over)) * 6 - Math.round((parseFloat(ball.over) % 1) * 10);
    const requiredRate = ballsRemaining > 0 ? (runsNeeded / ballsRemaining) * 6 : 0;
    
    return { 
      status: 'strategy_analyzed',
      runsNeeded,
      ballsRemaining,
      requiredRate: requiredRate.toFixed(2)
    };
  };

  const socialAgent = async () => {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Simulate sentiment score updates
    if (ball.event === 'WICKET') {
      currentSentiment = Math.max(1.0, currentSentiment - 2.5);
    } else if (ball.event === 'SIX') {
      currentSentiment = Math.min(10.0, currentSentiment + 2.0);
    } else if (ball.event === 'FOUR') {
      currentSentiment = Math.min(10.0, currentSentiment + 1.0);
    } else {
      const targetSentiment = (ball.winProb / 10);
      currentSentiment += (targetSentiment - currentSentiment) * 0.2; 
    }

    return { 
      status: 'social_generated', 
      sentimentScore: currentSentiment.toFixed(1) 
    };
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
    eventId: currentBallIndex,
    over: ball.over,
    event: ball.event,
    results: {
      stats: statsRes,
      commentary: commsRes,
      strategy: strategyRes,
      social: socialRes
    }
  };

  return aggregatedPayload;
}

module.exports = {
  processBallEvent
};
