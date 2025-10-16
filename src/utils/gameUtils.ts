import { ItemType, Customer } from '../types';

export const ITEMS: ItemType[] = ['狂雷运动饮料', '周小六钢笔', '我雷个豆'];

let nextCustomerId = 1;
export function generateCustomer(position: number): Customer {
  const item = ITEMS[Math.floor(Math.random() * ITEMS.length)];
  return {
    id: nextCustomerId++,
    position,
    itemNeeded: item
  };
}

export function formatTime(time: number) {
  return `${time}s`;
}

export function calculatePrice(item: ItemType): number {
  if (item === '狂雷运动饮料') return Math.floor(Math.random() * 10) + 3;
  if (item === '周小六钢笔') return Math.floor(Math.random() * 8) + 2;
  if (item === '我雷个豆') return Math.floor(Math.random() * 8) + 2;
  return 1;
}