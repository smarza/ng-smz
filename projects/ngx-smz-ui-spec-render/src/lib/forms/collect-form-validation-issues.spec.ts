import { FormBuilder, Validators } from '@angular/forms';
import { describe, expect, it } from 'vitest';

import { collectFormValidationIssues } from './collect-form-validation-issues';

describe('collectFormValidationIssues', () => {
  it('returns an empty array when the form is valid', () => {
    const builder = new FormBuilder();
    const group = builder.group({
      email: ['hello@example.com', [Validators.required, Validators.email]],
      password: ['secret', Validators.required],
    });

    expect(collectFormValidationIssues(group)).toEqual([]);
  });

  it('collects errors for invalid controls with dot paths for nested groups', () => {
    const builder = new FormBuilder();
    const group = builder.group({
      profile: builder.group({
        name: ['', Validators.required],
      }),
    });

    const issues = collectFormValidationIssues(group);

    expect(issues).toEqual([
      {
        controlPath: 'profile.name',
        errors: { required: true },
        messages: ['Validação inválida: required.'],
      },
    ]);
  });

  it('collects multiple invalid fields', () => {
    const builder = new FormBuilder();
    const group = builder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });

    const issues = collectFormValidationIssues(group);

    expect(issues).toHaveLength(2);
    expect(issues).toContainEqual({
      controlPath: 'email',
      errors: { required: true },
      messages: ['Validação inválida: required.'],
    });
    expect(issues).toContainEqual({
      controlPath: 'password',
      errors: { required: true },
      messages: ['Validação inválida: required.'],
    });
  });

  it('uses validation messages by field when provided', () => {
    const builder = new FormBuilder();
    const group = builder.group({
      email: ['', [Validators.required]],
    });

    const issues = collectFormValidationIssues(group, {
      email: ['Campo obrigatório.'],
    });

    expect(issues).toEqual([
      {
        controlPath: 'email',
        errors: { required: true },
        messages: ['Campo obrigatório.'],
      },
    ]);
  });
});
