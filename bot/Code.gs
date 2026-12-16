/**
 * Telegram-бот → Google Таблица.
 * Каждый имейл из сообщения попадает новой строкой на лист «Задача 2».
 * Скрипт должен быть создан из самой таблицы: Расширения → Apps Script.
 */

const SHEET_NAME = 'Задача 2';
const SHEET_HEADER = ['Дата', 'Имейл'];
const PROCESSED_TTL_SECONDS = 6 * 60 * 60;

const REPLIES = {
  start: 'Пришлите имейл, и я сохраню его в таблицу.',
  notFound: 'Не вижу имейла. Пример: name@example.com',
  failed: 'Не получилось записать. Попробуйте ещё раз.',
  saved: (emails) => `Записал: ${emails.join(', ')}`,
};

/** Находит имейлы в произвольном тексте. */
class EmailParser {
  static parse(text) {
    const found = text.match(/[\p{L}\d._%+-]+@(?:[\p{L}\d-]+\.)+[\p{L}\d-]{2,}/gu) || [];
    return [...new Set(found.map((email) => email.toLowerCase()))];
  }
}

/** Лист таблицы в роли базы данных. */
class EmailRepository {
  constructor(spreadsheet) {
    this.spreadsheet = spreadsheet;
  }

  add(emails) {
    const sheet = this.getSheet_();
    const now = new Date();
    // Апостроф заставляет таблицу хранить значение как текст, а не как формулу.
    const rows = emails.map((email) => [now, `'${email}`]);
    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, SHEET_HEADER.length).setValues(rows);
    SpreadsheetApp.flush();
  }

  getSheet_() {
    const existing = this.spreadsheet.getSheetByName(SHEET_NAME);
    if (existing) return existing;

    const sheet = this.spreadsheet.insertSheet(SHEET_NAME, this.spreadsheet.getSheets().length);
    sheet.appendRow(SHEET_HEADER);
    sheet.setFrozenRows(1);
    return sheet;
  }
}

/** Минимальный клиент Telegram Bot API. */
class TelegramClient {
  constructor(token) {
    this.baseUrl = `https://api.telegram.org/bot${token}`;
  }

  sendMessage(chatId, text) {
    return this.call_('sendMessage', { chat_id: chatId, text });
  }

  setWebhook(url) {
    return this.call_('setWebhook', { url, allowed_updates: ['message'] });
  }

  call_(method, payload) {
    const response = UrlFetchApp.fetch(`${this.baseUrl}/${method}`, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true,
    });
    const result = JSON.parse(response.getContentText());
    if (!result.ok) throw new Error(`Telegram ${method}: ${result.description}`);
    return result;
  }
}

/** Telegram может прислать одно обновление повторно: помним уже обработанные. */
class UpdateLog {
  constructor(cache) {
    this.cache = cache;
  }

  has(updateId) {
    return this.cache.get(String(updateId)) !== null;
  }

  add(updateId) {
    this.cache.put(String(updateId), '1', PROCESSED_TTL_SECONDS);
  }
}

/** Сценарий бота. Зависимости приходят снаружи. */
class EmailBot {
  constructor({ telegram, repository, updates }) {
    this.telegram = telegram;
    this.repository = repository;
    this.updates = updates;
  }

  handle({ update_id: updateId, message }) {
    if (!message || this.updates.has(updateId)) return;
    const reply = this.process_(message.text || message.caption || '');
    this.updates.add(updateId);
    this.telegram.sendMessage(message.chat.id, reply);
  }

  process_(text) {
    if (text.startsWith('/start')) return REPLIES.start;

    const emails = EmailParser.parse(text);
    if (!emails.length) return REPLIES.notFound;

    try {
      this.repository.add(emails);
      return REPLIES.saved(emails);
    } catch (error) {
      console.error(error);
      return REPLIES.failed;
    }
  }
}

/** Точка входа: сюда Telegram присылает сообщения. */
function doPost(event) {
  const properties = PropertiesService.getScriptProperties();
  const secret = properties.getProperty('WEBHOOK_SECRET');

  if (secret && event.parameter.secret === secret) {
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      new EmailBot({
        telegram: new TelegramClient(properties.getProperty('BOT_TOKEN')),
        repository: new EmailRepository(SpreadsheetApp.getActiveSpreadsheet()),
        updates: new UpdateLog(CacheService.getScriptCache()),
      }).handle(JSON.parse(event.postData.contents));
    } catch (error) {
      console.error(error);
    } finally {
      lock.releaseLock();
    }
  }

  // HtmlService отвечает кодом 200. ContentService дал бы редирект 302,
  // и Telegram присылал бы то же сообщение снова.
  return HtmlService.createHtmlOutput('ok');
}

/** Запустить один раз вручную после публикации веб-приложения. */
function connectWebhook() {
  const properties = PropertiesService.getScriptProperties();
  const { BOT_TOKEN: token, WEB_APP_URL: url } = properties.getProperties();
  if (!token || !url) throw new Error('Заполните свойства скрипта BOT_TOKEN и WEB_APP_URL.');

  const secret = Utilities.getUuid();
  new TelegramClient(token).setWebhook(`${url}?secret=${secret}`);
  properties.setProperty('WEBHOOK_SECRET', secret);
  console.log('Бот подключён.');
}
