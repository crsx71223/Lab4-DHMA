import { DuelState, EnemyTemplate, ExchangeOutcome, Move } from '../types/combat';

export const MOVE_LABELS: Record<Move, string> = {
  thrust: 'Thrust (Swipe Up)',
  sweep: 'Sweeping Strike (Swipe Right)',
  block: 'Block (Long Press)',
};

export const ENEMY_TEMPLATES: EnemyTemplate[] = [
  { name: 'Goblin', strength: 4, stamina: 55 },
  { name: 'Ork', strength: 6, stamina: 75 },
  { name: 'Troll', strength: 8, stamina: 100 },
];

export const PLAYER_BASE_STATS = {
  strength: 5,
  stamina: 80,
};

export function getRandomEnemy(): EnemyTemplate {
  const index = Math.floor(Math.random() * ENEMY_TEMPLATES.length);
  return { ...ENEMY_TEMPLATES[index] };
}

export function getRandomMove(): Move {
  const moves: Move[] = ['thrust', 'sweep', 'block'];
  return moves[Math.floor(Math.random() * moves.length)];
}

export function calculateDamage(strength: number): number {
  const roll = Math.floor(Math.random() * 6) + 1;
  return Math.floor((roll - 0.5) * strength);
}

export function resolveExchange(playerMove: Move, enemyMove: Move): ExchangeOutcome {
  if (playerMove === enemyMove) return 'draw';

  const playerWins =
    (playerMove === 'thrust' && enemyMove === 'sweep') ||
    (playerMove === 'sweep' && enemyMove === 'block') ||
    (playerMove === 'block' && enemyMove === 'thrust');

  return playerWins ? 'player' : 'enemy';
}

export function createFreshDuelState(): DuelState {
  const enemy = getRandomEnemy();
  return {
    duelId: Date.now(),
    round: 1,
    phase: 'IDLE',
    playerStrength: PLAYER_BASE_STATS.strength,
    playerStamina: PLAYER_BASE_STATS.stamina,
    enemy,
    enemyStamina: enemy.stamina,
    enemyMove: 'block',
    playerMove: null,
    statusMessage: `A ${enemy.name} appears. Press "Start Round" to begin.`,
  };
}