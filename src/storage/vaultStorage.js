const VAULT_STORAGE_KEY = 'secure_vault_data';

export function vaultExists() {
  return localStorage.getItem(VAULT_STORAGE_KEY) !== null;
}

export function loadVaultData() {
  const raw = localStorage.getItem(VAULT_STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveVaultData(data) {
  localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(data));
}

export function clearVaultData() {
  localStorage.removeItem(VAULT_STORAGE_KEY);
}
