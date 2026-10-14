import { Component } from '@angular/core';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

@Component({
    selector: 'app-page-1',
    imports: [SmzButtonComponent],
    template: `
        <h1>Page 1</h1>
    `
})
export class Page1Component {
}