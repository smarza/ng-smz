import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CodeBlockComponent } from './code-block.component';
import { HighlightModule } from 'ngx-highlightjs';
import { OnlyBuildCodePipe } from './only-build-code.pipe';
import { RemoveOneTabPipe } from './remove-one-tab.pipe';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

@NgModule({
    declarations: [CodeBlockComponent, OnlyBuildCodePipe, RemoveOneTabPipe],
    imports: [
        CommonModule,
        SmzButtonComponent,
        HighlightModule,
    ],
    exports: [
        CodeBlockComponent,
        SmzButtonComponent
    ],
})
export class CodeBlockModule { }
