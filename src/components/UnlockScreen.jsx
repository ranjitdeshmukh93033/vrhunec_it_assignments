import { useState } from 'react';
import { LockIcon, ShieldIcon } from './Icons';

export default function UnlockScreen({ hasVault, onUnlock, onSetup, loading, error }) {
  const [mode, setMode] = useState(hasVault ? 'unlock' : 'setup');
  const [masterPassword, setMasterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (mode === 'setup') {
      if (
        hasVault &&
        !window.confirm(
          'Creating a new vault will permanently replace your existing encrypted data. Continue?',
        )
      ) {
        return;
      }
      onSetup(masterPassword, confirmPassword);
    } else {
      onUnlock(masterPassword);
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setMasterPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="unlock-screen">
      <div className="unlock-card">
        <div className="vault-icon-wrap" aria-hidden="true">
          <LockIcon size={32} />
        </div>

        <h1>Secure Vault</h1>
        <p className="unlock-subtitle">
          {mode === 'setup'
            ? 'Create a master password to protect your secrets.'
            : 'Enter your master password to unlock the vault.'}
        </p>

        <div className="badge-row">
          <span className="badge">
            <ShieldIcon size={12} />
            AES-256-GCM
          </span>
          <span className="badge success">Zero-Knowledge</span>
        </div>

        <form onSubmit={handleSubmit} className="unlock-form">
          <label htmlFor="master-password">Master Password</label>
          <input
            id="master-password"
            type="password"
            value={masterPassword}
            onChange={(event) => setMasterPassword(event.target.value)}
            placeholder="Enter master password"
            autoComplete="off"
            required
            minLength={mode === 'setup' ? 8 : 1}
          />

          {mode === 'setup' && (
            <>
              <label htmlFor="confirm-password">Confirm Password</label>
              <input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Confirm master password"
                autoComplete="off"
                required
                minLength={8}
              />
            </>
          )}

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            <LockIcon size={16} />
            {loading ? 'Please wait…' : mode === 'setup' ? 'Create Vault' : 'Unlock Vault'}
          </button>
        </form>

        {hasVault ? (
          <p className="mode-switch">
            {mode === 'unlock' ? (
              <>
                First time here?{' '}
                <button type="button" className="link-btn" onClick={() => switchMode('setup')}>
                  Create a new vault
                </button>
              </>
            ) : (
              <>
                Already have a vault?{' '}
                <button type="button" className="link-btn" onClick={() => switchMode('unlock')}>
                  Unlock existing vault
                </button>
              </>
            )}
          </p>
        ) : null}

        <p className="security-note">
          <ShieldIcon size={14} />
          <span>
            Your master password is never stored. Secrets are encrypted with AES-GCM before
            saving to localStorage.
          </span>
        </p>
      </div>
    </div>
  );
}
