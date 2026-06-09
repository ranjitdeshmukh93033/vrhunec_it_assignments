import { useMemo, useState } from 'react';
import SecretItem from './SecretItem';
import { KeyIcon, SearchIcon } from './Icons';

export default function SecretList({ secrets, onDelete, loading }) {
  const [search, setSearch] = useState('');

  const filteredSecrets = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return secrets;

    return secrets.filter(
      (secret) =>
        secret.name.toLowerCase().includes(query) ||
        secret.username.toLowerCase().includes(query) ||
        (secret.notes && secret.notes.toLowerCase().includes(query)),
    );
  }, [secrets, search]);

  return (
    <section className="panel secret-list-section">
      <div className="panel-header">
        <div className="panel-icon purple">
          <KeyIcon />
        </div>
        <h2>Your Secrets</h2>
        <span className="panel-count">{secrets.length}</span>
      </div>

      <div className="panel-body">
        {secrets.length > 0 && (
          <div className="search-wrap">
            <SearchIcon />
            <input
              type="search"
              className="search-input"
              placeholder="Search by name, username, or notes…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search secrets"
            />
          </div>
        )}

        {secrets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <KeyIcon size={24} />
            </div>
            <div>
              <strong>No secrets yet</strong>
              <br />
              Add your first credential using the form on the left.
            </div>
          </div>
        ) : filteredSecrets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <SearchIcon size={24} />
            </div>
            <div>
              <strong>No matches found</strong>
              <br />
              Try a different search term.
            </div>
          </div>
        ) : (
          <div className="secret-list">
            {filteredSecrets.map((secret) => (
              <SecretItem
                key={secret.id}
                secret={secret}
                onDelete={onDelete}
                loading={loading}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
