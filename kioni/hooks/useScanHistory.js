import { useState, useCallback } from 'react';

export function useScanHistory() {
  const [scans, setScans] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const performScan = useCallback(async (target) => {
    if (!target) {
      setError('Please enter a valid target');
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Scan failed');
      }

      const newScan = {
        id: Date.now(),
        target,
        riskScore: data.riskScore,
        openPorts: data.openPorts,
        timestamp: data.timestamp,
        status: 'Complete',
      };

      setScans((prevScans) => [newScan, ...prevScans]);
      return true;
    } catch (err) {
      setError(err.message || 'An error occurred during scanning');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);
  const clearScans = useCallback(() => setScans([]), []);

  return {
    scans,
    isLoading,
    error,
    performScan,
    clearError,
    clearScans,
  };
}
