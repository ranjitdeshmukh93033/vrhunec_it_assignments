import { useState } from 'react';
import PasswordGenerator from './PasswordGenerator';
import { PlusIcon, EyeIcon, EyeOffIcon } from './Icons';

const EMPTY_FORM = {
  name: '',
  username: '',
  password: '',
  notes: '',
};

export default function SecretForm({ onSubmit, loading }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [showPassword, setShowPassword] = useState(false);

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.username.trim() || !form.password) return;

    await onSubmit(form);
    setForm(EMPTY_FORM);
    setShowPassword(false);
  };

  return (
    <section className="panel secret-form-section">
      <div className="panel-header">
        <div className="panel-icon">
          <PlusIcon />
        </div>
        <h2>Add New Secret</h2>
      </div>

      <div className="panel-body">
        <form onSubmit={handleSubmit} className="secret-form">
          <div className="form-row">
            <label htmlFor="secret-name">Name</label>
            <input
              id="secret-name"
              type="text"
              value={form.name}
              onChange={updateField('name')}
              placeholder="e.g. GitHub, Gmail, AWS"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="secret-username">Username</label>
            <input
              id="secret-username"
              type="text"
              value={form.username}
              onChange={updateField('username')}
              placeholder="e.g. john@example.com"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="secret-password">Password</label>
            <div className="password-input-group">
              <input
                id="secret-password"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={updateField('password')}
                placeholder="Enter password"
                required
                autoComplete="off"
              />
              <button
                type="button"
                className="icon-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="secret-notes">Notes (optional)</label>
            <textarea
              id="secret-notes"
              value={form.notes}
              onChange={updateField('notes')}
              placeholder="Security questions, backup codes, etc."
              rows={3}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            <PlusIcon size={16} />
            {loading ? 'Saving…' : 'Save Secret'}
          </button>
        </form>

        <PasswordGenerator onUse={(password) => setForm((prev) => ({ ...prev, password }))} />
      </div>
    </section>
  );
}
