# Secure Vault

A frontend-only password manager that encrypts secrets in the browser before storing them in `localStorage`. Built with React and the Web Crypto API.

## Setup

**Requirements:** Node.js 18+

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

**Production build:**

```bash
npm run build
npm run preview
```

## Usage

1. **First visit** — Create a master password (minimum 8 characters). This password is never stored.
2. **Unlock** — Enter your master password to decrypt and view secrets.
3. **Add secrets** — Store name, username, password, and optional notes.
4. **Lock** — Click "Lock Vault" or refresh the page. The vault auto-locks on refresh.
5. **Search** — Filter secrets by name, username, or notes (search runs on in-memory decrypted data only).

## Architectural Decisions

### Separation of Concerns

| Layer | Responsibility |
|-------|----------------|
| `src/crypto/encryption.js` | Key derivation (PBKDF2), AES-GCM encrypt/decrypt |
| `src/storage/vaultStorage.js` | Read/write encrypted blob to `localStorage` |
| `src/services/vaultService.js` | Vault lifecycle: create, unlock, add/delete secrets |
| `src/hooks/useVault.js` | React state; holds `CryptoKey` in a ref (never in state) |
| `src/components/` | UI only — no crypto or storage logic |

### Encryption

- **Algorithm:** AES-256-GCM (authenticated encryption via Web Crypto API)
- **Key derivation:** PBKDF2 with SHA-256, 310,000 iterations (OWASP recommendation)
- **IV:** Random 12-byte nonce per encryption operation
- **Storage format:** `{ salt: base64, ciphertext: base64 }` in `localStorage`

### Security Decisions

1. **Master password never persisted** — Only used in memory to derive the encryption key.
2. **CryptoKey stored in a React ref** — Not in React state or `localStorage`, so it is cleared on lock/refresh.
3. **Plaintext secrets never touch storage** — The full vault JSON is encrypted as one blob before saving.
4. **Salt is stored** — Salts are not secret; storing them is standard practice for password-based key derivation.
5. **Wrong password detection** — AES-GCM authentication fails on decrypt, surfacing a generic "Incorrect master password" error (no oracle leak).
6. **Clipboard auto-clear** — Copied passwords are cleared from the clipboard after 30 seconds (best-effort; requires clipboard read permission).

### What This App Does Not Provide

- Protection against malware or physical access to an unlocked vault
- Multi-device sync (no backend)
- Account recovery if the master password is lost

## Assumptions

- The app runs in a modern browser with Web Crypto API support (Chrome, Firefox, Safari, Edge).
- Users accept that losing the master password means permanent data loss.
- `localStorage` is acceptable for this assignment; production systems might prefer IndexedDB with additional hardening.
- A single encrypted vault blob is sufficient; per-secret encryption would add complexity without meaningful benefit here since the whole vault is decrypted on unlock anyway.

## Tech Stack

- React 19 + Vite
- Browser Web Crypto API (no third-party crypto libraries)
- `localStorage` for persistence
- No backend

## Project Structure

```
src/
├── crypto/encryption.js      # PBKDF2 + AES-GCM
├── storage/vaultStorage.js   # localStorage adapter
├── services/vaultService.js  # Business logic
├── hooks/useVault.js         # React state management
├── utils/                    # Password generator, clipboard helper
└── components/               # UI components
```
