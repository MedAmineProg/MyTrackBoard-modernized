import { useState, useEffect, useCallback } from 'react';
import api from './api';

// Small GET helper: returns { data, loading, error, reload }.
// Unwraps the backend's { data: [...] } envelope.
export default function useApi(path) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(path);
      setData(res.data && res.data.data !== undefined ? res.data.data : res.data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}
