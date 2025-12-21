import React from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

const TrustBadge = ({ score }) => {
    let color = 'var(--color-trust-low)';
    let bg = '#ffebee';
    let icon = <AlertTriangle size={14} strokeWidth={3} />;

    if (score >= 80) {
        color = 'var(--color-trust-high)';
        bg = '#e8f5e9';
        icon = <ShieldCheck size={14} strokeWidth={3} />;
    } else if (score >= 50) {
        color = 'var(--color-trust-med)';
        bg = '#fffde7';
        icon = <ShieldCheck size={14} strokeWidth={3} />;
    }

    return (
        <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '12px',
            fontWeight: '900',
            border: `2px solid ${color}`,
            padding: '4px 8px',
            borderRadius: '99px',
            backgroundColor: 'white',
            color: color,
            boxShadow: '2px 2px 0 rgba(0,0,0,0.1)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
        }} title={`Trust Score: ${score}/100`}>
            {icon}
            <span>{score} TRUST</span>
        </div>
    );
};

export default TrustBadge;
