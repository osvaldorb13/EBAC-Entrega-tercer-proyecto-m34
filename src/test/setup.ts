// Este archivo se ejecuta ANTES de cada suite de tests.
// Configura el entorno global de testing.

// jsdom no incluye TextEncoder/TextDecoder que usa react-router internamente.
// Los tomamos del módulo 'util' de Node.js y los registramos como globales.
import { TextEncoder, TextDecoder } from 'util';
Object.assign(global, { TextEncoder, TextDecoder });

// React 18 requiere esta variable para saber que está en un entorno de testing
// que usa act(). Sin esto, muestra warnings en cada render/unmount.
(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// Silencia warnings de React en la consola durante tests (opcional).
// Si quieres ver los warnings, comenta estas líneas.
const originalError = console.error;
const originalWarn = console.warn;

beforeAll(() => {
  console.error = (...args: unknown[]) => {
    // Filtra warnings conocidos de React en tests
    if (
      typeof args[0] === "string" &&
      args[0].includes("ReactDOMTestUtils.act")
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
  console.warn = (...args: unknown[]) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("ReactDOMTestUtils.act")
    ) {
      return;
    }
    originalWarn.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
  console.warn = originalWarn;
});
