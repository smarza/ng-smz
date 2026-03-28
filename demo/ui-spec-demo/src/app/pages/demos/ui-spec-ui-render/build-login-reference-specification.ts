import { createJsonRenderElement, createUiSpecificationDocumentBuilder } from '@ngx-smz/ui-spec';

/**
 * Fluent {@link Build()} output semantically matching `assets/ui-spec/login-spec-playground.json` (**FR-009**).
 */
export function buildLoginReferenceSpecificationThroughDocumentBuilder(): unknown {
  const card = createJsonRenderElement('login-card', 'Card');
  const heading = createJsonRenderElement('login-heading', 'Heading');

  heading.setProps({
    title: 'Welcome back with Fluent Builder',
    subtitle: 'Sign in to continue',
  });

  const form = createJsonRenderElement('login-form', 'Form');

  form.setProps({ formId: 'login-form' });

  const email = createJsonRenderElement('email', 'Input');

  email.setProps({
    type: 'email',
    name: 'email',
    label: 'Email',
    placeholder: 'you@example.com',
    validators: {
      required: true,
      email: true,
    },
  });

  const password = createJsonRenderElement('password', 'Input');

  password.setProps({
    type: 'password',
    name: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    validators: {
      required: true,
    },
  });

  const rememberMe = createJsonRenderElement('rememberMe', 'Checkbox');

  rememberMe.setProps({
    name: 'rememberMe',
    label: 'Remember me',
    defaultValue: true,
  });

  const submit = createJsonRenderElement('submit', 'Button');

  submit.setProps({
    label: 'Sign in',
    variant: 'primary',
    action: {
      type: 'submit',
      formId: 'login-form',
    },
  });

  const forgotPassword = createJsonRenderElement('forgot-password', 'Link');

  forgotPassword.setProps({
    label: 'Forgot password?',
    action: {
      type: 'navigate',
      to: '/forgot-password',
    },
  });

  form.appendChild(email);
  form.appendChild(password);
  form.appendChild(rememberMe);
  form.appendChild(submit);
  form.appendChild(forgotPassword);

  card.appendChild(heading);
  card.appendChild(form);


  const documentBuilder = createUiSpecificationDocumentBuilder();

  documentBuilder.setVersion('0.1.0').setRoot(card);

  const built = documentBuilder.Build()();

  if (built === null) {
    return null;
  }

  return built as unknown;
}

/**
 * Fluent {@link Build()} output semantically matching `assets/ui-spec/api-validation-errors-spec.json`.
 */
export function buildApiValidationErrorsReferenceSpecificationThroughDocumentBuilder(): unknown {
  const page = createJsonRenderElement('api-validation-errors-page', 'Page');

  page.setProps({ title: 'Validation errors' });

  const container = createJsonRenderElement('api-validation-errors-layout', 'CenteredContainer');
  const card = createJsonRenderElement('api-validation-errors-card', 'Card');
  const heading = createJsonRenderElement('api-validation-errors-heading', 'Heading');

  heading.setProps({
    title: 'The API left you a punch list',
    subtitle:
      '422 Unprocessable Entity — the payload was readable, the rules were not impressed.',
  });

  card.setProps({ width: 'lg' });

  const statusRow = createJsonRenderElement('api-validation-status-row', 'Row');

  statusRow.setProps({ gap: 'sm', align: 'center' });

  const tagHttp = createJsonRenderElement('api-validation-tag-http', 'Tag');

  tagHttp.setProps({ icon: '🌐', label: 'HTTP 422', tone: 'info' });

  const tagEntity = createJsonRenderElement('api-validation-tag-entity', 'Tag');

  tagEntity.setProps({ label: 'Unprocessable Entity', tone: 'neutral' });

  const tagCount = createJsonRenderElement('api-validation-tag-count', 'Tag');

  tagCount.setProps({ icon: '⛔', label: '3 blocking issues', tone: 'warning' });

  statusRow.appendChild(tagHttp);
  statusRow.appendChild(tagEntity);
  statusRow.appendChild(tagCount);

  const intro = createJsonRenderElement('api-validation-errors-intro', 'Text');

  intro.setProps({
    variant: 'muted',
    text:
      'Think of this as a polite bouncer: authentication is fine, but a few fields still need to match what the contract promises before we persist anything.',
  });

  const sectionLabel = createJsonRenderElement('api-validation-errors-section-label', 'Text');

  sectionLabel.setProps({
    variant: 'emphasis',
    text: 'What to fix (newest first)',
  });

  const errorBlock1 = createJsonRenderElement('api-validation-error-block-1', 'Stack');
  const error1Tags = createJsonRenderElement('api-validation-error-1-tags', 'Row');

  error1Tags.setProps({ gap: 'sm', align: 'center' });

  const error1TagPath = createJsonRenderElement('api-validation-error-1-icon', 'Tag');

  error1TagPath.setProps({ icon: '✉️', label: 'billing/contactEmail', tone: 'info' });

  const error1TagCode = createJsonRenderElement('api-validation-error-1-code', 'Tag');

  error1TagCode.setProps({ label: 'BAD_FORMAT', tone: 'danger' });

  const error1TagSeverity = createJsonRenderElement('api-validation-error-1-severity', 'Tag');

  error1TagSeverity.setProps({ label: 'field', tone: 'warning' });

  const error1Message = createJsonRenderElement('api-validation-error-1-message', 'Text');

  error1Message.setProps({
    variant: 'danger',
    text: '"norbert@" looks like it forgot the domain. The API wants a complete, routable mailbox.',
  });

  error1Tags.appendChild(error1TagPath);
  error1Tags.appendChild(error1TagCode);
  error1Tags.appendChild(error1TagSeverity);

  errorBlock1.appendChild(error1Tags);
  errorBlock1.appendChild(error1Message);

  const errorBlock2 = createJsonRenderElement('api-validation-error-block-2', 'Stack');
  const error2Tags = createJsonRenderElement('api-validation-error-2-tags', 'Row');

  error2Tags.setProps({ gap: 'sm', align: 'center' });

  const error2TagPath = createJsonRenderElement('api-validation-error-2-icon', 'Tag');

  error2TagPath.setProps({ icon: '👤', label: 'profile/age', tone: 'info' });

  const error2TagCode = createJsonRenderElement('api-validation-error-2-code', 'Tag');

  error2TagCode.setProps({ label: 'MIN_AGE_FOR_PRO', tone: 'neutral' });

  const error2TagSeverity = createJsonRenderElement('api-validation-error-2-severity', 'Tag');

  error2TagSeverity.setProps({ label: 'rule', tone: 'warning' });

  const error2Message = createJsonRenderElement('api-validation-error-2-message', 'Text');

  error2Message.setProps({
    variant: 'danger',
    text: '12 is valid JSON, but this tier requires 18+ for the selected product.',
  });

  error2Tags.appendChild(error2TagPath);
  error2Tags.appendChild(error2TagCode);
  error2Tags.appendChild(error2TagSeverity);

  errorBlock2.appendChild(error2Tags);
  errorBlock2.appendChild(error2Message);

  const errorBlock3 = createJsonRenderElement('api-validation-error-block-3', 'Stack');
  const error3Tags = createJsonRenderElement('api-validation-error-3-tags', 'Row');

  error3Tags.setProps({ gap: 'sm', align: 'center' });

  const error3TagPath = createJsonRenderElement('api-validation-error-3-icon', 'Tag');

  error3TagPath.setProps({ icon: '📦', label: 'items[0].quantity', tone: 'info' });

  const error3TagCode = createJsonRenderElement('api-validation-error-3-code', 'Tag');

  error3TagCode.setProps({ label: 'INSUFFICIENT_STOCK', tone: 'danger' });

  const error3TagSeverity = createJsonRenderElement('api-validation-error-3-severity', 'Tag');

  error3TagSeverity.setProps({ label: 'inventory', tone: 'neutral' });

  const error3Message = createJsonRenderElement('api-validation-error-3-message', 'Text');

  error3Message.setProps({
    variant: 'danger',
    text: 'You asked for 24; warehouse shows 7 on hand. Lower the quantity or split the line.',
  });

  error3Tags.appendChild(error3TagPath);
  error3Tags.appendChild(error3TagCode);
  error3Tags.appendChild(error3TagSeverity);

  errorBlock3.appendChild(error3Tags);
  errorBlock3.appendChild(error3Message);

  const metaRow = createJsonRenderElement('api-validation-errors-meta-row', 'Row');

  metaRow.setProps({ gap: 'sm', align: 'center' });

  const metaCorrelation = createJsonRenderElement('api-validation-meta-correlation', 'Tag');

  metaCorrelation.setProps({ icon: '🧾', label: '8f3c1d9e…b1a901', tone: 'neutral' });

  const metaVerb = createJsonRenderElement('api-validation-meta-verb', 'Tag');

  metaVerb.setProps({ label: 'POST /api/v2/orders', tone: 'info' });

  metaRow.appendChild(metaCorrelation);
  metaRow.appendChild(metaVerb);

  const metaCaption = createJsonRenderElement('api-validation-errors-meta-caption', 'Text');

  metaCaption.setProps({
    variant: 'meta',
    text: 'Share the correlation id with support if you need help untangling server-side rules.',
  });

  const linkRow = createJsonRenderElement('api-validation-errors-link-row', 'Row');

  linkRow.setProps({ gap: 'md', align: 'center' });

  const linkBack = createJsonRenderElement('api-validation-errors-link-back', 'Link');

  linkBack.setProps({
    label: 'Back to the editor with my draft',
    action: {
      type: 'navigate',
      to: '/editor/last-request',
    },
  });

  const linkDocs = createJsonRenderElement('api-validation-errors-link-docs', 'Link');

  linkDocs.setProps({
    label: 'How validation errors work',
    action: {
      type: 'navigate',
      to: '/docs/api/validation-errors',
    },
  });

  linkRow.appendChild(linkBack);
  linkRow.appendChild(linkDocs);

  const stack = createJsonRenderElement('api-validation-errors-stack', 'Stack');

  stack.appendChild(statusRow);
  stack.appendChild(intro);
  stack.appendChild(sectionLabel);
  stack.appendChild(errorBlock1);
  stack.appendChild(errorBlock2);
  stack.appendChild(errorBlock3);
  stack.appendChild(metaRow);
  stack.appendChild(metaCaption);
  stack.appendChild(linkRow);

  card.appendChild(heading);
  card.appendChild(stack);

  container.appendChild(card);
  page.appendChild(container);

  const documentBuilder = createUiSpecificationDocumentBuilder();

  documentBuilder.setVersion('0.1.0').setRoot(page);

  const built = documentBuilder.Build()();

  if (built === null) {
    return null;
  }

  return built as unknown;
}
