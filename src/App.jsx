import { useVault } from './hooks/useVault';
import UnlockScreen from './components/UnlockScreen';
import VaultDashboard from './components/VaultDashboard';
import './App.css';

export default function App() {
  const {
    isLocked,
    secrets,
    error,
    loading,
    hasVault,
    lock,
    unlock,
    setupVault,
    addSecret,
    deleteSecret,
  } = useVault();

  if (isLocked) {
    return (
      <UnlockScreen
        hasVault={hasVault}
        onUnlock={unlock}
        onSetup={setupVault}
        loading={loading}
        error={error}
      />
    );
  }

  return (
    <VaultDashboard
      secrets={secrets}
      onAddSecret={addSecret}
      onDeleteSecret={deleteSecret}
      onLock={lock}
      loading={loading}
      error={error}
    />
  );
}
