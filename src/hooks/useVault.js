import { useCallback, useRef, useState } from 'react';
import {
  vaultExists,
  createVault,
  unlockVault,
  addSecret as addSecretService,
  deleteSecret as deleteSecretService,
  buildSecret,
} from '../services/vaultService';

export function useVault() {
  const [isLocked, setIsLocked] = useState(true);
  const [secrets, setSecrets] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const cryptoKeyRef = useRef(null);

  const lock = useCallback(() => {
    cryptoKeyRef.current = null;
    setSecrets([]);
    setIsLocked(true);
    setError('');
  }, []);

  const unlock = useCallback(async (masterPassword) => {
    setLoading(true);
    setError('');
    try {
      const { key, secrets: decryptedSecrets } = await unlockVault(masterPassword);
      cryptoKeyRef.current = key;
      setSecrets(decryptedSecrets);
      setIsLocked(false);
    } catch (err) {
      setError(err.message || 'Failed to unlock vault.');
    } finally {
      setLoading(false);
    }
  }, []);

  const setupVault = useCallback(async (masterPassword, confirmPassword) => {
    if (masterPassword.length < 8) {
      setError('Master password must be at least 8 characters.');
      return;
    }
    if (masterPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const { key, secrets: emptySecrets } = await createVault(masterPassword);
      cryptoKeyRef.current = key;
      setSecrets(emptySecrets);
      setIsLocked(false);
    } catch (err) {
      setError(err.message || 'Failed to create vault.');
    } finally {
      setLoading(false);
    }
  }, []);

  const addSecret = useCallback(async (formData) => {
    const key = cryptoKeyRef.current;
    if (!key) return;

    setLoading(true);
    setError('');
    try {
      const secret = buildSecret(formData);
      const updated = await addSecretService(secrets, secret, key);
      setSecrets(updated);
    } catch (err) {
      setError(err.message || 'Failed to save secret.');
    } finally {
      setLoading(false);
    }
  }, [secrets]);

  const deleteSecret = useCallback(async (secretId) => {
    const key = cryptoKeyRef.current;
    if (!key) return;

    setLoading(true);
    setError('');
    try {
      const updated = await deleteSecretService(secrets, secretId, key);
      setSecrets(updated);
    } catch (err) {
      setError(err.message || 'Failed to delete secret.');
    } finally {
      setLoading(false);
    }
  }, [secrets]);

  return {
    isLocked,
    secrets,
    error,
    loading,
    hasVault: vaultExists(),
    lock,
    unlock,
    setupVault,
    addSecret,
    deleteSecret,
    clearError: () => setError(''),
  };
}
