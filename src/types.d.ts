/// <reference types="react" />

declare global {
  namespace React {
    interface MouseEvent<T = Element> {
      clientX: number;
      clientY: number;
      currentTarget: T;
    }
    
    interface FormEvent<T = Element> {
      currentTarget: T;
      preventDefault: () => void;
    }
  }
}

export {};
