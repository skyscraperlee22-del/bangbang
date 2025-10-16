import React from 'react';
import { Customer } from '../types';

const CustomerSlot = ({ position, customer, selectedItem, onServe }: {
  position: number,
  customer?: Customer,
  selectedItem: string | null,
  onServe: (id: number) => void
}) => {
  return (
    <div style={{
      width: '120px',
      height: '120px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      border: '2px dashed #ddd',
      borderRadius: '12px',
      background: '#fef3c7'
    }}>
      {customer ? (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem' }}>🧑‍🦰</div>
          <div style={{ fontWeight: 'bold', marginTop: '0.3rem', color: '#f59e42' }}>{customer.itemNeeded}</div>
          <button
            style={{
              marginTop: '0.5rem',
              fontSize: '0.9rem',
              borderRadius: '6px',
              border: 'none',
              background: selectedItem === customer.itemNeeded ? '#6366f1' : '#dbeafe',
              color: selectedItem === customer.itemNeeded ? '#fff' : '#333',
              padding: '0.3rem 0.7rem',
              cursor: selectedItem === customer.itemNeeded ? 'pointer' : 'not-allowed'
            }}
            disabled={selectedItem !== customer.itemNeeded}
            onClick={() => onServe(customer.id)}
          >买东西</button>
        </div>
      ) : (
        <span style={{ color: '#ddd' }}>（空）</span>
      )}
    </div>
  );
};

export default CustomerSlot;