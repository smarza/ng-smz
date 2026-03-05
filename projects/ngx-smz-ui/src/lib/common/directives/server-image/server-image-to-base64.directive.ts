/* eslint-disable @angular-eslint/directive-selector -- legacy selector */
/* eslint-disable no-console -- image load debugging */
import { AfterViewInit, Directive, ElementRef, HostBinding, HostListener, inject, Input, NgModule, OnChanges, SimpleChanges } from '@angular/core';
import { isEmpty } from '../../../builders/common/utils';
import { SmzDialogsService } from '../../../modules/smz-dialogs/public-api';
import { SmzDialogBuilder } from '../../../builders/smz-dialogs/dialog-builder';
import { SmzEnvironment } from '../../../config';

@Directive({
  selector: 'img[serverImageToBase64]',
  host: {
    '(error)': 'updateUrl()',
    '(load)': 'load()',
    '[src]': 'src'
  },
  standalone: false
})
export class ServerImageToBase64Directive implements AfterViewInit, OnChanges {
  private readonly environment = inject(SmzEnvironment);

  @Input() public src: string;
  @Input() public path: string;
  @Input() public placeholder = 'assets/images/placeholder.jpeg';
  @Input() public errorPlaceholder = 'assets/images/error-placeholder.jpeg';
  @Input() public maximize = false;
  @Input() public openMaximized = false;
  @Input() public title = '';
  @Input() public useServerPath = true;
  @HostBinding('class') public className: string;
  public currentSrc: string;

  constructor(private el: ElementRef, private dialogs: SmzDialogsService) { }

  public ngOnChanges(changes: SimpleChanges): void {
    if (!changes['path']?.isFirstChange()) {
      this.setupImage();
    }
  }

  public ngAfterViewInit(): void {
    this.setupImage();

    if (this.maximize) {
      (this.el.nativeElement as HTMLImageElement).classList.add('cursor-zoom-in');
    }
  }

  public updateUrl(): void {
    this.src = this.errorPlaceholder;
  }

  public load(): void {
    this.className = 'image-loaded';
  }

  @HostListener('click', ['$event'])
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- HostListener passes event; signature required
  public onClick(_event: Event): void {

    if (!this.maximize) {return ;}

    this.dialogs.open(new SmzDialogBuilder()
        .setTitle(this.title)
        .allowMaximize()
        .if(this.openMaximized)
          .openMaximized()
          .endIf
        .setLayout('EXTRA_LARGE', 'col-8')
        .setLayout('LARGE', 'col-10')
        .setLayout('MEDIUM', 'col-12')
        .html([`<img src="${this.currentSrc}" class="w-full">`])
        .hideFooter()
        .build());
  }

  public setupImage(): void {
    const img = new Image();

    if (this.useServerPath && this.environment.serverUrl == null) {
      throw Error('ServerPathPipe needs a property named \'serverUrl\' on environment constant');
    }

    if (isEmpty(this.path)) {
      this.path = this.placeholder;
    }
    else if (this.useServerPath) {
      const path = this.environment.serverUrl;
      const relativeUrl = this.path;

      if (relativeUrl.startsWith('/')) {
        this.path = `${path}${relativeUrl}`;
      }
      else {
        this.path = `${path}/${relativeUrl}`;
      }
    }

    img.onload = (): void => {
      this.setImage(this.path);
    };

    img.onerror = (): void => {
      this.setImage(this.errorPlaceholder);
    };

    this.toDataURL(this.path, (): void => {
      // optional: use base64 result
    });

    img.src = this.path;
  }

  private toDataURL(url: string, callback: (result: string | ArrayBuffer | null) => void): void {
    const xhr = new XMLHttpRequest();

    xhr.onload = function (): void {
      const reader = new FileReader();
      reader.onloadend = function (): void {
        callback(reader.result);
      };
      reader.readAsDataURL(xhr.response);
    };

    xhr.open('GET', url);
    xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
    xhr.setRequestHeader('Content-Type', 'image/jpg');
    xhr.responseType = 'blob';
    xhr.send();
  }

  private setImage(src: string): void {
    (this.el.nativeElement as HTMLImageElement).setAttribute('src', src);
    this.currentSrc = src;
  }

}

@NgModule({
  imports: [],
  exports: [ServerImageToBase64Directive],
  declarations: [ServerImageToBase64Directive],
  providers: [],
})
export class NgxSmzServerImageToBase64Module { }
