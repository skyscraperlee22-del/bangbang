export type ItemType = '狂雷运动饮料' | '周小六钢笔' | '我雷个豆';

export type Customer = {
  id: number;
  position: number;
  itemNeeded: ItemType;
};

export type GameState = 'idle' | 'playing' | 'roundEnd';