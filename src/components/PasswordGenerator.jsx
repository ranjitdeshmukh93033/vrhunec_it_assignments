import { useState } from 'react';
import { generatePassword } from '../utils/passwordGenerator';
import { copyToClipboard } from '../utils/clipboard';
import { CopyIcon, SparklesIcon } from './Icons';

export default function PasswordGenerator({ onUse }) {
  const [length, setLength] = useState(16);
  const [generated, setGenerated] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setGenerated(generatePassword(length));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generated) return;
    await copyToClipboard(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="password-generator">
      <div className="generator-header">
        <SparklesIcon />
        <h3>Password Generator</h3>
      </div>
      <div className="generator-controls">
        <label htmlFor="gen-length">Length: {length}</label>
        <input
          id="gen-length"
          type="range"
          min="8"
          max="64"
          value={length}
          onChange={(event) => setLength(Number(event.target.value))}
        />
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleGenerate}>
          Generate
        </button>
      </div>
      {generated && (
        <div className="generated-password">
          <code>{generated}</code>
          <div className="generator-actions">
            <button
              type="button"
              className={`btn btn-ghost btn-sm ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
            >
              <CopyIcon />
              {copied ? 'Copied!' : 'Copy'}
            </button>
            {onUse && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onUse(generated)}>
                Use Password
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
