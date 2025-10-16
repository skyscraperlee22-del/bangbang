import React from 'react';
import { ItemType } from '../types';

const ItemCard = ({
  item,
  cooldown,
  isSelected,
  inventory,
  onPrepare,
  onSelect
}: {
  item: ItemType,
  cooldown: number,
  isSelected: boolean,
  inventory: number,
  onPrepare: () => void,
  onSelect: () => void
}) => (
  <div style={{
    border: isSelected ? '2px solid #6366f1' : '1px solid #ddd',
    borderRadius: '10px',
    padding: '1rem',
    background: '#f3f4f6'
  }}>
    <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{item}</div>
    <div>库存：<span style={{ fontWeight: 'bold' }}>{inventory}</span></div>
    <div>
      <button
        style={{
          marginTop: '0.5rem',
          marginRight: '0.5rem',
          borderRadius: '6px',
          border: 'none',
          background: cooldown > 0 ? '#d1d5db' : '#6366f1',
          color: '#fff',
          padding: '0.4rem 0.8rem',
          cursor: cooldown > 0 ? 'not-allowed' : 'pointer'
        }}
        disabled={cooldown > 0}
        onClick={onPrepare}
      >{cooldown > 0 ? `准备中(${cooldown}s)` : '准备'}</button>
      <button
        style={{
          borderRadius: '6px',
          border: 'none',
          background: isSelected ? '#6366f1' : '#dbeafe',
          color: isSelected ? '#fff' : '#374151',
          padding: '0.4rem 0.8rem',
          cursor: 'pointer'
        }}
        onClick={onSelect}
      >选中</button>
    </div>
  </div>
);

export default ItemCard;