import SecretForm from './SecretForm';
import SecretList from './SecretList';
import { LockIcon, ShieldIcon } from './Icons';

export default function VaultDashboard({
  secrets,
  onAddSecret,
  onDeleteSecret,
  onLock,
  loading,
  error,
}) {
  return (
    <div className="vault-dashboard">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <div className="nav-logo">
            <ShieldIcon size={20} />
          </div>
          <div>
            <h1>Secure Vault</h1>
            <p>Encrypted password manager</p>
          </div>
        </div>
        <div className="nav-actions">
          <span className="status-pill">
            <span className="status-dot" />
            Vault Unlocked
          </span>
          <button type="button" className="btn btn-secondary" onClick={onLock}>
            <LockIcon size={16} />
            Lock Vault
          </button>
        </div>
      </nav>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Total Secrets</div>
          <div className="stat-value accent">{secrets.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Encryption</div>
          <div className="stat-value" style={{ fontSize: '16px' }}>AES-256-GCM</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Storage</div>
          <div className="stat-value" style={{ fontSize: '16px' }}>Encrypted</div>
        </div>
      </div>

      {error && (
        <p className="error-banner" role="alert">
          {error}
        </p>
      )}

      <main className="dashboard-content">
        <SecretForm onSubmit={onAddSecret} loading={loading} />
        <SecretList secrets={secrets} onDelete={onDeleteSecret} loading={loading} />
      </main>
    </div>
  );
}
