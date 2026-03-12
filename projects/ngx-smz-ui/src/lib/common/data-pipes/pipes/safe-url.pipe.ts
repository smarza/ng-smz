import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Pipe({
  name: 'safeUrl',
  standalone: false
})
export class SafeUrlPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) { }

  public transform(url: string): ReturnType<DomSanitizer['bypassSecurityTrustResourceUrl']> {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}