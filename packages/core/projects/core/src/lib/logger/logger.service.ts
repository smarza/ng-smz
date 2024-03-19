import { Injectable } from '@angular/core';
import { LogLevel } from './log-level';

@Injectable({
  providedIn: 'root',
})
export class LoggerService {
  private currentLogLevel: LogLevel = LogLevel.None;

  // Método para definir o nível de log
  public setLogLevel(level: LogLevel): void {
    this.currentLogLevel = level;
  }

  public info(msg: string, ...objs: any[]): void {
    this.logWith(LogLevel.Info, msg, objs);
  }

  public warn(msg: string, ...objs: any[]): void {
    this.logWith(LogLevel.Warn, msg, objs);
  }

  public error(msg: string, ...objs: any[]): void {
    this.logWith(LogLevel, msg, objs);
    throw new Error(msg);
  }

  private logWith(level: any, msg: string, ...objs: any[]): void {
    if (level <= this.currentLogLevel) {

      // Construir o estilo para o console baseado no nível de log
      const style = `color: ${
        level === LogLevel.Info ? '#6495ED' :
        level === LogLevel.Warn ? '#FF8C00' :
        level === LogLevel.Error ? '#DC143C' : 'inherit'
      }`;

      // Verificar se há objetos a serem logados
      if (objs.length > 0 && objs.every(x => x.length > 0)) {
        console.log(`%c${msg}`, style, ...objs);
      }
      else {
        console.log(`%c${msg}`, style);
      }
    }
  }
}
