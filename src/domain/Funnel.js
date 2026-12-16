/** Воронка «из 100 обращений» с пересчётом на реальный поток. */
export class Funnel {
  constructor({ label, stages }) {
    this.label = label;
    this.stages = stages;
  }

  forVolume(volume) {
    return this.stages.map((stage) => ({ ...stage, count: (volume * stage.per100) / 100 }));
  }

  biggestDrop() {
    return this.stages
      .slice(1)
      .map((stage, i) => ({
        from: this.stages[i],
        to: stage,
        lost: this.stages[i].per100 - stage.per100,
      }))
      .reduce((worst, drop) => (drop.lost > worst.lost ? drop : worst));
  }

  get paidPer100() {
    return this.stages.at(-1).per100;
  }
}
