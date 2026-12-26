import { afterEach, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { RegisterServiceWorker } from "../register-service-worker";

/**
 * Файлы первого захода приходят раньше, чем включается воркер, и в кеш сами не
 * попадают. Без повторного запроса словарь имён не работал бы офлайн.
 */
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function open(controller: object | null) {
  const worker = Object.assign(new EventTarget(), {
    controller,
    register: vi.fn().mockResolvedValue(undefined),
  });
  Object.defineProperty(navigator, "serviceWorker", { value: worker, configurable: true });
  const fetched = vi.fn().mockResolvedValue(undefined);
  let report: (names: string[]) => void = () => {};
  class Observer {
    constructor(callback: (list: { getEntries: () => { name: string }[] }) => void) {
      report = (names) => callback({ getEntries: () => names.map((name) => ({ name })) });
    }
    observe = vi.fn();
  }
  vi.stubEnv("NODE_ENV", "production");
  vi.stubGlobal("fetch", fetched);
  vi.stubGlobal("PerformanceObserver", Observer);
  render(<RegisterServiceWorker />);
  return { worker, fetched, report: (names: string[]) => report(names) };
}

it("первый заход: страница и её файлы, словарь тоже, проходят через воркер", () => {
  const { worker, fetched, report } = open(null);
  expect(fetched).not.toHaveBeenCalled();
  worker.dispatchEvent(new Event("controllerchange"));
  expect(fetched).toHaveBeenCalledWith(location.href);
  const chunk = `${location.origin}/name-generator/_next/static/chunks/a.js`;
  report([chunk, "https://example.com/_next/static/b.js", `${location.origin}/icon.png`]);
  // Повторный запрос сам попадает в отчёт: второй раз его не шлём.
  report([chunk]);
  expect(fetched.mock.calls.map(([url]) => url)).toEqual([location.href, chunk]);
});

it("воркер уже работает: лишних запросов нет", () => {
  const { worker, fetched } = open({});
  worker.dispatchEvent(new Event("controllerchange"));
  expect(fetched).not.toHaveBeenCalled();
});
