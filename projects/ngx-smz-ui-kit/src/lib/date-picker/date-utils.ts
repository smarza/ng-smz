/* eslint-disable quotes -- o formato usa aspas simples como delimitador literal */
import { SmzTranslation } from '../core/locale.service';

const pad = (value: number, length = 2): string => String(value).padStart(length, '0');

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

type Token = { kind: 'literal'; value: string } | { kind: 'field'; value: string };

/** Quebra um formato estilo jQuery UI (`dd/mm/yy`) em tokens de campo e literais (texto entre aspas simples). */
function tokenize(format: string): Token[] {
  const tokens: Token[] = [];
  const fields = ['yy', 'y', 'MM', 'M', 'mm', 'm', 'dd', 'd', 'DD', 'D', 'oo', 'o', '@', '!'];
  let index = 0;

  while (index < format.length) {
    if (format[index] === "'") {
      if (format[index + 1] === "'") {
        tokens.push({ kind: 'literal', value: "'" });
        index += 2;
        continue;
      }
      const end = format.indexOf("'", index + 1);
      const stop = end === -1 ? format.length : end;
      tokens.push({ kind: 'literal', value: format.slice(index + 1, stop) });
      index = stop + 1;
      continue;
    }

    const field = fields.find((candidate) => format.startsWith(candidate, index));
    if (field) {
      tokens.push({ kind: 'field', value: field });
      index += field.length;
    }
    else {
      tokens.push({ kind: 'literal', value: format[index] });
      index += 1;
    }
  }
  return tokens;
}

function dayOfYear(date: Date): number {
  return Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000);
}

/** Formata uma data (so a parte de data) no formato estilo jQuery UI: d, dd, o, oo, D, DD, m, mm, M, MM, y, yy, @, !. */
export function smzFormatDate(date: Date, format: string, translation: SmzTranslation): string {
  return tokenize(format)
    .map((token) => {
      if (token.kind === 'literal') return token.value;
      switch (token.value) {
      case 'd': return String(date.getDate());
      case 'dd': return pad(date.getDate());
      case 'o': return String(dayOfYear(date));
      case 'oo': return pad(dayOfYear(date), 3);
      case 'D': return translation.dayNamesShort?.[date.getDay()] ?? '';
      case 'DD': return translation.dayNames?.[date.getDay()] ?? '';
      case 'm': return String(date.getMonth() + 1);
      case 'mm': return pad(date.getMonth() + 1);
      case 'M': return translation.monthNamesShort?.[date.getMonth()] ?? '';
      case 'MM': return translation.monthNames?.[date.getMonth()] ?? '';
      case 'y': return String(date.getFullYear()).slice(-2);
      case 'yy': return String(date.getFullYear());
      case '@': return String(date.getTime());
      case '!': return String(date.getTime() * 10000 + 621355968000000000);
      default: return '';
      }
    })
    .join('');
}

/** Interpreta um texto de data no formato dado; retorna `null` quando nao bate ou a data nao existe. */
export function smzParseDate(text: string, format: string, translation: SmzTranslation): Date | null {
  const tokens = tokenize(format);
  const groups: string[] = [];
  const names = (list?: string[]): string => (list ?? []).map(escapeRegExp).join('|');

  const pattern = tokens
    .map((token) => {
      if (token.kind === 'literal') return escapeRegExp(token.value);
      groups.push(token.value);
      switch (token.value) {
      case 'd': case 'm': case 'o': return '(\\d{1,2})';
      case 'dd': case 'mm': return '(\\d{2})';
      case 'oo': return '(\\d{3})';
      case 'y': return '(\\d{2})';
      case 'yy': return '(\\d{4})';
      case 'D': return `(${names(translation.dayNamesShort)})`;
      case 'DD': return `(${names(translation.dayNames)})`;
      case 'M': return `(${names(translation.monthNamesShort)})`;
      case 'MM': return `(${names(translation.monthNames)})`;
      case '@': case '!': return '(\\d+)';
      default: return '';
      }
    })
    .join('');

  const match = new RegExp(`^${pattern}$`, 'i').exec(text.trim());
  if (!match) return null;

  const now = new Date();
  let year = now.getFullYear();
  let month = 0;
  let day = 1;
  let dayOfYearValue = -1;

  for (let i = 0; i < groups.length; i++) {
    const raw = match[i + 1];
    switch (groups[i]) {
    case 'd': case 'dd': day = Number(raw); break;
    case 'o': case 'oo': dayOfYearValue = Number(raw); break;
    case 'm': case 'mm': month = Number(raw) - 1; break;
    case 'M': month = (translation.monthNamesShort ?? []).findIndex((name) => name.toLowerCase() === raw.toLowerCase()); break;
    case 'MM': month = (translation.monthNames ?? []).findIndex((name) => name.toLowerCase() === raw.toLowerCase()); break;
    case 'y': { const short = Number(raw); year = short <= (now.getFullYear() % 100) + 10 ? 2000 + short : 1900 + short; break; }
    case 'yy': year = Number(raw); break;
    case '@': return new Date(Number(raw));
    case '!': return new Date((Number(raw) - 621355968000000000) / 10000);
    default: break;
    }
  }

  if (month < 0 || month > 11) return null;
  if (dayOfYearValue > 0) {
    month = 0;
    day = dayOfYearValue;
  }

  const date = new Date(year, month, day);
  if (dayOfYearValue < 0 && (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day)) return null;
  return date;
}

export const smzSameDay = (first: Date | null | undefined, second: Date | null | undefined): boolean =>
  !!first && !!second && first.getFullYear() === second.getFullYear() && first.getMonth() === second.getMonth() && first.getDate() === second.getDate();

export const smzStartOfDay = (date: Date): Date => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const smzTwoDigits = pad;

/** Primeiro dia exibido na grade do mes: volta ate o `firstDayOfWeek`. */
export function smzCalendarStart(year: number, month: number, firstDayOfWeek: number): Date {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() - firstDayOfWeek + 7) % 7;
  return new Date(year, month, 1 - offset);
}
