/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { SmzDocumentState } from '../models/smz-document';

export const SmzJsPdfUtils = {
  addPageNumbers: (pdf: any, state: SmzDocumentState) => {

    const totalPages = pdf.internal.getNumberOfPages();

    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFontSize(8);

      const x = pdf.internal.pageSize.width - state.export.margin.right;
      const y = pdf.internal.pageSize.height - state.export.margin.bottom;
      const text = `${state.locale.pageNumbers.page} ${i} ${state.locale.pageNumbers.of} ${totalPages}`;
      const options = { align: 'right' };

      pdf.text(x, y, text, options);
    }

  }
};