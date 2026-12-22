import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach } from 'vitest';

afterEach(cleanup);

beforeEach(() => {
  if (!document.getElementById('overlays')) {
    document.body.appendChild(document.createElement('div')).id = 'overlays';
  }
});
