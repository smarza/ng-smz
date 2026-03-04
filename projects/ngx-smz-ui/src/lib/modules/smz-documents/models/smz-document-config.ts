/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzDocumentGlobals } from './smz-document';
import { SmzDocumentPaper } from './smz-document-paper';

export interface SmzDocumentConfig {
  globals: SmzDocumentGlobals;
  viewer: {
    container: string;
    paper: string;
  };
  titles: {
    container: string;
    text: string;
  };
  subTitles: {
    container: string;
    text: string;
  };
  dividers: {
    container: string;
  };
  fields: {
    container: string;
    label: string;
    text: string;
  };

  fieldsGroup: {
    container: string;
  };

  tables: {
    container: string;
    header: {
      container: string;
      columns: string;
    }
    content: string
  };

  contents: {
    container: string;
  };

  charts: {
    container: string;
  };

  components: {
    container: string;
  };

  images: {
    container: string;
    styles: string;
  };
}