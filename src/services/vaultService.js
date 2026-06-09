import {
  deriveKey,
  encrypt,
  decrypt,
  generateSalt,
  serializeSalt,
  deserializeSalt,
} from '../crypto/encryption';
import {
  vaultExists,
  loadVaultData,
  saveVaultData,
} from '../storage/vaultStorage';

export { vaultExists };

function createSecretId() {
  return crypto.randomUUID();
}

export async function createVault(masterPassword) {
  const salt = generateSalt();
  const key = await deriveKey(masterPassword, salt);
  const ciphertext = await encrypt(JSON.stringify([]), key);

  saveVaultData({
    salt: serializeSalt(salt),
    ciphertext,
  });

  return { key, secrets: [] };
}

export async function unlockVault(masterPassword) {
  const stored = loadVaultData();
  if (!stored?.salt || !stored?.ciphertext) {
    throw new Error('No vault found. Create a new vault first.');
  }

  const salt = deserializeSalt(stored.salt);
  const key = await deriveKey(masterPassword, salt);

  try {
    const plaintext = await decrypt(stored.ciphertext, key);
    const secrets = JSON.parse(plaintext);
    return { key, secrets };
  } catch {
    throw new Error('Incorrect master password.');
  }
}

export async function persistSecrets(secrets, key) {
  const stored = loadVaultData();
  if (!stored?.salt) {
    throw new Error('Vault data is missing.');
  }

  const ciphertext = await encrypt(JSON.stringify(secrets), key);
  saveVaultData({
    salt: stored.salt,
    ciphertext,
  });
}

export function buildSecret({ name, username, password, notes = '' }) {
  return {
    id: createSecretId(),
    name: name.trim(),
    username: username.trim(),
    password,
    notes: notes.trim(),
    createdAt: new Date().toISOString(),
  };
}

export async function addSecret(secrets, secret, key) {
  const updated = [...secrets, secret];
  await persistSecrets(updated, key);
  return updated;
}

export async function deleteSecret(secrets, secretId, key) {
  const updated = secrets.filter((secret) => secret.id !== secretId);
  await persistSecrets(updated, key);
  return updated;
}
