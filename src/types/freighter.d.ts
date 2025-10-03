declare global {
  interface Window {
    freighterApi?: {
      isConnected(): Promise<boolean>;
      getPublicKey(): Promise<string>;
      signTransaction(transaction: string): Promise<string>;
      setAllowed(allow: boolean): Promise<void>;
    };
  }
}

export {};

