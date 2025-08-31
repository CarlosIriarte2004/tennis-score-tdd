import { TennisGame } from '../tennisGame.js';


describe('Tennis Score - TDD', () => {
  test('Empieza el set: Love-Love', () => {
    const game = new TennisGame('Player 1', 'Player 2');
    expect(game.score()).toBe('Love-Love');
  });
});

test('Jugador 1 anota: 15-Love', () => {
  const game = new TennisGame('Player 1', 'Player 2');
  game.pointTo('Player 1');
  expect(game.score()).toBe('15-Love');
});

test('Jugador 2 anota: 15-15', () => {
  const game = new TennisGame('Player 1', 'Player 2');
  game.pointTo('Player 1'); // 15-0
  game.pointTo('Player 2'); // 15-15
  expect(game.score()).toBe('15-15');
});

test('Jugador 1 anota: 30-15', () => {
  const game = new TennisGame('Player 1', 'Player 2');
  game.pointTo('Player 1'); // 15-0
  game.pointTo('Player 2'); // 15-15
  game.pointTo('Player 1'); // 30-15
  expect(game.score()).toBe('30-15');
});

test('Jugador 2 anota: 30-30', () => {
  const game = new TennisGame('Player 1', 'Player 2');
  game.pointTo('Player 1'); // 15-0
  game.pointTo('Player 2'); // 15-15
  game.pointTo('Player 1'); // 30-15
  game.pointTo('Player 2'); // 30-30
  expect(game.score()).toBe('30-30');
});

test('Jugador 1 anota: 40-30', () => {
  const game = new TennisGame('Player 1', 'Player 2');
  game.pointTo('Player 1'); // 15-0
  game.pointTo('Player 2'); // 15-15
  game.pointTo('Player 1'); // 30-15
  game.pointTo('Player 2'); // 30-30
  game.pointTo('Player 1'); // 40-30
  expect(game.score()).toBe('40-30');
});

test('Jugador 2 anota: Deuce', () => {
  const game = new TennisGame('Player 1', 'Player 2');
  game.pointTo('Player 1'); // 15-0
  game.pointTo('Player 2'); // 15-15
  game.pointTo('Player 1'); // 30-15
  game.pointTo('Player 2'); // 30-30
  game.pointTo('Player 1'); // 40-30
  game.pointTo('Player 2'); // 40-40 => Deuce
  expect(game.score()).toBe('Deuce');
});

test('Jugador 1 anota: Advantage Player 1', () => {
  const game = new TennisGame('Player 1', 'Player 2');
  // llegar a Deuce
  game.pointTo('Player 1'); // 15-0
  game.pointTo('Player 2'); // 15-15
  game.pointTo('Player 1'); // 30-15
  game.pointTo('Player 2'); // 30-30
  game.pointTo('Player 1'); // 40-30
  game.pointTo('Player 2'); // Deuce
  // ventaja
  game.pointTo('Player 1');
  expect(game.score()).toBe('Advantage Player 1');
});

test('Jugador 1 anota: Game for Player 1', () => {
  const game = new TennisGame('Player 1', 'Player 2');
  // hasta Advantage P1
  game.pointTo('Player 1'); // 15-0
  game.pointTo('Player 2'); // 15-15
  game.pointTo('Player 1'); // 30-15
  game.pointTo('Player 2'); // 30-30
  game.pointTo('Player 1'); // 40-30
  game.pointTo('Player 2'); // Deuce
  game.pointTo('Player 1'); // Adv P1
  // gana el game
  game.pointTo('Player 1');
  expect(game.score()).toBe('Game for Player 1');
});
