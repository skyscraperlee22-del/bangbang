import React from 'react';

export const Card = (props: any) => (
  <div style={{
    background: '#fff',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    marginBottom: '0.5rem',
    ...props.style
  }}>{props.children}</div>
);

export const Button = ({ children, onClick, style }: any) => (
  <button
    onClick={onClick}
    style={{
      background: '#6366f1',
      color: '#fff',
      border: 'none',
      borderRadius: '6px',
      padding: '0.5rem 1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      ...style
    }}
  >
    {children}
  </button>
);

export const ProgressBar = ({ value }: { value: number }) => (
  <div style={{ width: '100%', background: '#e0e7ff', borderRadius: '6px', height: '10px' }}>
    <div style={{
      width: `${value}%`,
      background: '#6366f1',
      height: '100%',
      borderRadius: '6px'
    }} />
  </div>
);

export const Dialog = ({ open, onOpenChange, children }: any) => (
  open ? <div style={{
    position: 'fixed',
    left: 0, top: 0, right: 0, bottom: 0,
    background: 'rgba(0,0,0,0.25)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }}>
    <div style={{
      background: '#fff',
      borderRadius: '12px',
      padding: '2rem',
      minWidth: '300px',
      maxWidth: '90vw',
      boxShadow: '0 4px 24px rgba(0,0,0,0.15)'
    }}>
      {children}
      <button
        style={{
          position: 'absolute',
          top: 10,
          right: 20,
          background: 'none',
          border: 'none',
          fontSize: '1.3rem',
          cursor: 'pointer'
        }}
        onClick={() => onOpenChange(false)}
      >✖</button>
    </div>
  </div> : null
);

export const DialogContent = ({ children }: any) => <div>{children}</div>;
export const DialogHeader = ({ children }: any) => <div style={{ marginBottom: '1rem' }}>{children}</div>;
export const DialogTitle = ({ children }: any) => <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{children}</div>;
export const DialogDescription = ({ children }: any) => <div style={{ color: '#555', marginTop: '0.3rem' }}>{children}</div>;
export const DialogClose = ({ children }: any) => <div>{children}</div>;