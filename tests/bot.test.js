import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { beforeEach, describe, expect, it } from 'vitest';

const source = readFileSync(new URL('../bot/Code.gs', import.meta.url), 'utf8');

/** Подменяет сервисы Google и выполняет настоящий Code.gs. */
function createEnvironment() {
  const sheets = new Map([['Задание №1', []]]);
  const sent = [];
  const cache = new Map();
  const properties = {
    BOT_TOKEN: 'test-token',
    WEB_APP_URL: 'https://script.test/exec',
    WEBHOOK_SECRET: 's3cret',
  };

  const wrap = (rows) => ({
    appendRow: (row) => rows.push(row),
    setFrozenRows: () => {},
    getLastRow: () => rows.length,
    getRange: (row) => ({
      setValues: (values) => values.forEach((value, i) => (rows[row - 1 + i] = value)),
    }),
  });

  const context = vm.createContext({
    console: { log() {}, error() {} },
    SpreadsheetApp: {
      flush() {},
      getActiveSpreadsheet: () => ({
        getSheets: () => [...sheets.keys()],
        getSheetByName: (name) => (sheets.has(name) ? wrap(sheets.get(name)) : null),
        insertSheet: (name) => wrap(sheets.set(name, []).get(name)),
      }),
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key) => properties[key] ?? null,
        getProperties: () => properties,
        setProperty: (key, value) => (properties[key] = value),
      }),
    },
    CacheService: {
      getScriptCache: () => ({
        get: (key) => cache.get(key) ?? null,
        put: (key, value) => cache.set(key, value),
      }),
    },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    HtmlService: { createHtmlOutput: (text) => text },
    Utilities: { getUuid: () => 'new-secret' },
    UrlFetchApp: {
      fetch: (url, { payload }) => {
        sent.push({ endpoint: url, ...JSON.parse(payload) });
        return { getContentText: () => '{"ok":true}' };
      },
    },
  });
  vm.runInContext(source, context);

  const post = (text, { updateId = 1, secret = 's3cret' } = {}) =>
    context.doPost({
      parameter: { secret },
      postData: {
        contents: JSON.stringify({ update_id: updateId, message: { chat: { id: 5 }, text } }),
      },
    });

  return {
    context,
    post,
    properties,
    sent,
    hasSheet: () => sheets.has('Задача 2'),
    emails: () => (sheets.get('Задача 2') ?? []).slice(1).map((row) => row[1]),
  };
}

describe('Telegram-бот', () => {
  let env;
  beforeEach(() => {
    env = createEnvironment();
  });

  it('создаёт лист и записывает имейл', () => {
    expect(env.post('anna@example.com')).toBe('ok');
    expect(env.emails()).toEqual(["'anna@example.com"]);
    expect(env.sent[0].text).toContain('anna@example.com');
  });

  it('достаёт несколько имейлов из текста и дописывает строки', () => {
    env.post('почты: A.B+1@mail.co.uk, иван@почта.рф.');
    env.post('c@d.io', { updateId: 2 });
    expect(env.emails()).toEqual(["'a.b+1@mail.co.uk", "'иван@почта.рф", "'c@d.io"]);
  });

  it('не дублирует запись при повторной доставке', () => {
    env.post('a@b.com');
    env.post('a@b.com');
    expect(env.emails()).toHaveLength(1);
  });

  it('на текст без имейла отвечает подсказкой и ничего не пишет', () => {
    env.post('привет');
    expect(env.hasSheet()).toBe(false);
    expect(env.sent[0].text).toContain('Не вижу имейла');
  });

  it('игнорирует запросы с чужим секретом', () => {
    env.post('a@b.com', { secret: 'wrong' });
    expect(env.hasSheet()).toBe(false);
    expect(env.sent).toHaveLength(0);
  });

  it('подключает вебхук с новым секретом', () => {
    env.context.connectWebhook();
    expect(env.sent[0].endpoint).toContain('/setWebhook');
    expect(env.sent[0].url).toBe('https://script.test/exec?secret=new-secret');
    expect(env.properties.WEBHOOK_SECRET).toBe('new-secret');
  });
});
