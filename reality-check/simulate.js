// Monte Carlo simulation of 1,000 possible years.
// Goals are served in priority order from each week's free time.
function seeded(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function simulate(freeHours, goals, runs = 1000) {
  const random = seeded(2027); // same input gives same answer
  const wins = goals.map(() => 0);

  for (let run = 0; run < runs; run++) {
    const done = goals.map(() => 0);
    const missed = goals.map(() => 0); // weeks in a row with no time

    for (let week = 0; week < 52; week++) {
      // 8% of weeks are lost (illness, exams, travel); others vary
      let left = random() < 0.08 ? 0 : freeHours * (0.6 + random() * 0.55);

      goals.forEach((goal, i) => {
        const got = Math.min(goal.need, left);
        left -= got;
        // restart cost: after 3 missed weeks, only half the time counts
        done[i] += missed[i] >= 3 ? got / 2 : got;
        missed[i] = got > 0 ? 0 : missed[i] + 1;
      });
    }
    // success = at least 75% of the year's planned hours
    goals.forEach((goal, i) => {
      if (done[i] >= goal.need * 52 * 0.75) wins[i]++;
    });
  }
  return wins.map(w => Math.round((w / runs) * 100));
}

if (typeof module !== "undefined") module.exports = simulate;