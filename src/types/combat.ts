export type Move = 'thrust' | 'sweep' | 'block';

export type ExchangeOutcome = 'player' | 'enemy' | 'draw';

export type GamePhase =
  | 'IDLE'
  | 'PLAYER_TURN'
  | 'MONSTER_TURN'
  | 'VICTORY'
  | 'DEFEAT';

export interface EnemyTemplate {
  name: 'Goblin' | 'Ork' | 'Troll';
  strength: number;
  stamina: number;
}

export interface DamageEvent {
  id: number;
  amount: number;
}

export interface DuelState {
  duelId: number;
  round: number;
  phase: GamePhase;
  playerStrength: number;
  playerStamina: number;
  enemy: EnemyTemplate;
  enemyStamina: number;
  enemyMove: Move;
  playerMove: Move | null;
  statusMessage: string;
}