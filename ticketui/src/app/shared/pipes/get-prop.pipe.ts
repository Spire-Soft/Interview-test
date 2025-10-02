import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'getProp' })
export class GetPropPipe implements PipeTransform {
  transform(obj: any, path: string, defaultValue: any = null): any {
    if (!obj || !path) return defaultValue;
    const keys = path.split('.');
    let result = obj;

    for (const key of keys) {
      if (result == null) return defaultValue;
      const arrayMatch = key.match(/^(\d+)$/);
      if (arrayMatch) {
        const index = parseInt(arrayMatch[1], 10);
        result = Array.isArray(result) ? result[index] : defaultValue;
      } else {
        result = result[key];
      }
    }

    return result !== undefined && result !== null ? result : defaultValue;
  }
}
