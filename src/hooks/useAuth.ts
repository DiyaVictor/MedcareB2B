import { useEffect } from 'react';
import { onAuthChange } from '../services/firebase';
import { useAuthStore } from '../store/authStore';

export function useAuthInit() {
  const { setUser, setLoading } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, [setUser, setLoading]);
}
