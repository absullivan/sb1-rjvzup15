import React from 'react';
import { ArrowLeft, Github } from 'lucide-react';

interface CodeGalleryProps {
  onClose: () => void;
}

export function CodeGallery({ onClose }: CodeGalleryProps) {
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <button
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '16px',
              fontFamily: 'Space Mono, monospace'
            }}
          >
            <ArrowLeft style={{ marginRight: '8px' }} />
            Back
          </button>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src="/icons/noun-computer.svg" alt="Code" style={{ width: '32px', height: '32px', marginRight: '12px' }} />
            <h1 style={{ margin: 0, fontSize: '24px', color: 'white', fontFamily: 'Space Mono, monospace' }}>Code</h1>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '4px', padding: '32px' }}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white', marginBottom: '16px', fontFamily: 'Space Mono, monospace' }}>Check out my projects</h2>
            <a
              href="https://github.com/absullivan"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '12px 24px',
                border: '2px solid white',
                borderRadius: '4px',
                color: 'white',
                textDecoration: 'none',
                fontFamily: 'Space Mono, monospace'
              }}
            >
              <Github style={{ marginRight: '8px' }} />
              Visit My GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}