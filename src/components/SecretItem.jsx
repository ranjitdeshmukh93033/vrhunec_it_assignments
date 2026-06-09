import { useState } from 'react';
import { copyToClipboard } from '../utils/clipboard';
import { ChevronIcon, CopyIcon, EyeIcon, EyeOffIcon, TrashIcon } from './Icons';

export default function SecretItem({ secret, onDelete, loading }) {
  const [expanded, setExpanded] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const initial = secret.name.charAt(0) || '?';

  const handleCopy = async (field, value) => {
    await copyToClipboard(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${secret.name}"? This cannot be undone.`)) {
      onDelete(secret.id);
    }
  };

  return (
    <article className={`secret-item ${expanded ? 'expanded' : ''}`}>
      <button
        type="button"
        className="secret-header"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        <span className="secret-avatar">{initial}</span>
        <div className="secret-title">
          <span className="secret-name">{secret.name}</span>
          <span className="secret-username">{secret.username}</span>
        </div>
        <ChevronIcon expanded={expanded} />
      </button>

      {expanded && (
        <div className="secret-details">
          <div className="detail-row">
            <span className="detail-label">Username</span>
            <div className="detail-value">
              <span>{secret.username}</span>
            </div>
            <div className="detail-actions">
              <button
                type="button"
                className={`btn btn-ghost btn-sm ${copiedField === 'username' ? 'copied' : ''}`}
                onClick={() => handleCopy('username', secret.username)}
              >
                <CopyIcon />
                {copiedField === 'username' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="detail-row">
            <span className="detail-label">Password</span>
            <div className="detail-value">
              <code>{showPassword ? secret.password : '••••••••••••'}</code>
            </div>
            <div className="detail-actions">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                {showPassword ? 'Hide' : 'Show'}
              </button>
              <button
                type="button"
                className={`btn btn-ghost btn-sm ${copiedField === 'password' ? 'copied' : ''}`}
                onClick={() => handleCopy('password', secret.password)}
              >
                <CopyIcon />
                {copiedField === 'password' ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {secret.notes && (
            <div className="detail-row">
              <span className="detail-label">Notes</span>
              <p className="detail-notes">{secret.notes}</p>
            </div>
          )}

          <div className="secret-footer">
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={handleDelete}
              disabled={loading}
            >
              <TrashIcon />
              Delete
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
