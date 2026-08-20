// src/StatusContext.tsx
import { createContext } from 'preact';
import { useContext } from 'preact/hooks';

export const StatusContext = createContext<{ set: (code: number) => void }>({
  set: () => {}, // no-op on the client
});

export function useStatus(code: number) {
  const { set } = useContext(StatusContext);
  set(code);
}
