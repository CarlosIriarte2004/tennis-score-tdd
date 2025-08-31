export class TennisGame {
  constructor(p1 = 'Player 1', p2 = 'Player 2') {
    this.p1 = p1;
    this.p2 = p2;
    this.p1Points = 0;
    this.p2Points = 0;
  }

  pointTo(player) {
    if (this.isGameOver()) return; // opcional: ignorar puntos luego de game
    if (player === this.p1) this.p1Points++;
    if (player === this.p2) this.p2Points++;
  }

  score() {
    // ¿Alguien ganó el game?
    const w = this.winner();
    if (w) return `Game for ${w}`;

    // Deuce / Advantage si ambos tienen 40 o más (>=3 puntos)
    if (this.p1Points >= 3 && this.p2Points >= 3) {
      if (this.p1Points === this.p2Points) return 'Deuce';
      if (this.p1Points === this.p2Points + 1) return `Advantage ${this.p1}`;
      if (this.p2Points === this.p1Points + 1) return `Advantage ${this.p2}`;
    }

    // Marcador normal
    const map = ['Love', '15', '30', '40'];
    const left = map[Math.min(this.p1Points, 3)];
    const right = map[Math.min(this.p2Points, 3)];
    return `${left}-${right}`;
  }

  winner() {
    // Gana si tiene 4 o más y 2 de diferencia
    if (this.p1Points >= 4 && this.p1Points >= this.p2Points + 2) return this.p1;
    if (this.p2Points >= 4 && this.p2Points >= this.p1Points + 2) return this.p2;
    return null;
  }

  isGameOver() {
    return !!this.winner();
  }
}
