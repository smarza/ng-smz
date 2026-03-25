import {
  createJsonRenderNestedElement,
  createUiSpecificationDocumentBuilder,
} from '@ngx-smz/ui-spec';

/**
 * Fluent {@link Build()} output semantically matching `assets/ui-spec/login-spec-playground.json` (**FR-009**).
 */
export function buildLoginReferenceSpecificationThroughDocumentBuilder(): unknown {
  const page = createJsonRenderNestedElement('login-page', 'smz.page');

  page.setProps({ title: 'Login' });

  const container = createJsonRenderNestedElement('login-container', 'smz.centered-container');
  const card = createJsonRenderNestedElement('login-card', 'smz.card');
  const heading = createJsonRenderNestedElement('login-heading', 'smz.heading');

  heading.setProps({
    title: 'Welcome back',
    subtitle: 'Sign in to continue',
  });

  const form = createJsonRenderNestedElement('login-form', 'smz.form');

  form.setProps({ formId: 'login-form' });

  const email = createJsonRenderNestedElement('email', 'smz.field.email');

  email.setProps({
    name: 'email',
    label: 'Email',
    placeholder: 'you@example.com',
    validators: {
      required: true,
      email: true,
    },
  });

  const password = createJsonRenderNestedElement('password', 'smz.field.password');

  password.setProps({
    name: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    validators: {
      required: true,
    },
  });

  const rememberMe = createJsonRenderNestedElement('rememberMe', 'smz.field.checkbox');

  rememberMe.setProps({
    name: 'rememberMe',
    label: 'Remember me',
    defaultValue: true,
  });

  const submit = createJsonRenderNestedElement('submit', 'smz.button');

  submit.setProps({
    label: 'Sign in',
    variant: 'primary',
    action: {
      type: 'submit',
      formId: 'login-form',
    },
  });

  const forgotPassword = createJsonRenderNestedElement('forgot-password', 'smz.link');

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

/**
 * Fluent {@link Build()} output semantically matching `assets/ui-spec/api-validation-errors-spec.json`.
 */
export function buildApiValidationErrorsReferenceSpecificationThroughDocumentBuilder(): unknown {
  const page = createJsonRenderNestedElement('api-validation-errors-page', 'smz.page');

  page.setProps({ title: 'Validation errors' });

  const container = createJsonRenderNestedElement('api-validation-errors-layout', 'smz.centered-container');
  const card = createJsonRenderNestedElement('api-validation-errors-card', 'smz.card');
  const heading = createJsonRenderNestedElement('api-validation-errors-heading', 'smz.heading');

  heading.setProps({
    title: 'The API left you a punch list',
    subtitle:
      '422 Unprocessable Entity — the payload was readable, the rules were not impressed.',
  });

  card.setProps({ width: 'lg' });

  const statusRow = createJsonRenderNestedElement('api-validation-status-row', 'smz.row');

  statusRow.setProps({ gap: 'sm', align: 'center' });

  const tagHttp = createJsonRenderNestedElement('api-validation-tag-http', 'smz.tag');

  tagHttp.setProps({ icon: '🌐', label: 'HTTP 422', tone: 'info' });

  const tagEntity = createJsonRenderNestedElement('api-validation-tag-entity', 'smz.tag');

  tagEntity.setProps({ label: 'Unprocessable Entity', tone: 'neutral' });

  const tagCount = createJsonRenderNestedElement('api-validation-tag-count', 'smz.tag');

  tagCount.setProps({ icon: '⛔', label: '3 blocking issues', tone: 'warning' });

  statusRow.appendChild(tagHttp);
  statusRow.appendChild(tagEntity);
  statusRow.appendChild(tagCount);

  const intro = createJsonRenderNestedElement('api-validation-errors-intro', 'smz.text');

  intro.setProps({
    variant: 'muted',
    text:
      'Think of this as a polite bouncer: authentication is fine, but a few fields still need to match what the contract promises before we persist anything.',
  });

  const sectionLabel = createJsonRenderNestedElement('api-validation-errors-section-label', 'smz.text');

  sectionLabel.setProps({
    variant: 'emphasis',
    text: 'What to fix (newest first)',
  });

  const errorBlock1 = createJsonRenderNestedElement('api-validation-error-block-1', 'smz.stack');
  const error1Tags = createJsonRenderNestedElement('api-validation-error-1-tags', 'smz.row');

  error1Tags.setProps({ gap: 'sm', align: 'center' });

  const error1TagPath = createJsonRenderNestedElement('api-validation-error-1-icon', 'smz.tag');

  error1TagPath.setProps({ icon: '✉️', label: 'billing/contactEmail', tone: 'info' });

  const error1TagCode = createJsonRenderNestedElement('api-validation-error-1-code', 'smz.tag');

  error1TagCode.setProps({ label: 'BAD_FORMAT', tone: 'danger' });

  const error1TagSeverity = createJsonRenderNestedElement('api-validation-error-1-severity', 'smz.tag');

  error1TagSeverity.setProps({ label: 'field', tone: 'warning' });

  const error1Message = createJsonRenderNestedElement('api-validation-error-1-message', 'smz.text');

  error1Message.setProps({
    variant: 'danger',
    text: '"norbert@" looks like it forgot the domain. The API wants a complete, routable mailbox.',
  });

  error1Tags.appendChild(error1TagPath);
  error1Tags.appendChild(error1TagCode);
  error1Tags.appendChild(error1TagSeverity);

  errorBlock1.appendChild(error1Tags);
  errorBlock1.appendChild(error1Message);

  const errorBlock2 = createJsonRenderNestedElement('api-validation-error-block-2', 'smz.stack');
  const error2Tags = createJsonRenderNestedElement('api-validation-error-2-tags', 'smz.row');

  error2Tags.setProps({ gap: 'sm', align: 'center' });

  const error2TagPath = createJsonRenderNestedElement('api-validation-error-2-icon', 'smz.tag');

  error2TagPath.setProps({ icon: '👤', label: 'profile/age', tone: 'info' });

  const error2TagCode = createJsonRenderNestedElement('api-validation-error-2-code', 'smz.tag');

  error2TagCode.setProps({ label: 'MIN_AGE_FOR_PRO', tone: 'neutral' });

  const error2TagSeverity = createJsonRenderNestedElement('api-validation-error-2-severity', 'smz.tag');

  error2TagSeverity.setProps({ label: 'rule', tone: 'warning' });

  const error2Message = createJsonRenderNestedElement('api-validation-error-2-message', 'smz.text');

  error2Message.setProps({
    variant: 'danger',
    text: '12 is valid JSON, but this tier requires 18+ for the selected product.',
  });

  error2Tags.appendChild(error2TagPath);
  error2Tags.appendChild(error2TagCode);
  error2Tags.appendChild(error2TagSeverity);

  errorBlock2.appendChild(error2Tags);
  errorBlock2.appendChild(error2Message);

  const errorBlock3 = createJsonRenderNestedElement('api-validation-error-block-3', 'smz.stack');
  const error3Tags = createJsonRenderNestedElement('api-validation-error-3-tags', 'smz.row');

  error3Tags.setProps({ gap: 'sm', align: 'center' });

  const error3TagPath = createJsonRenderNestedElement('api-validation-error-3-icon', 'smz.tag');

  error3TagPath.setProps({ icon: '📦', label: 'items[0].quantity', tone: 'info' });

  const error3TagCode = createJsonRenderNestedElement('api-validation-error-3-code', 'smz.tag');

  error3TagCode.setProps({ label: 'INSUFFICIENT_STOCK', tone: 'danger' });

  const error3TagSeverity = createJsonRenderNestedElement('api-validation-error-3-severity', 'smz.tag');

  error3TagSeverity.setProps({ label: 'inventory', tone: 'neutral' });

  const error3Message = createJsonRenderNestedElement('api-validation-error-3-message', 'smz.text');

  error3Message.setProps({
    variant: 'danger',
    text: 'You asked for 24; warehouse shows 7 on hand. Lower the quantity or split the line.',
  });

  error3Tags.appendChild(error3TagPath);
  error3Tags.appendChild(error3TagCode);
  error3Tags.appendChild(error3TagSeverity);

  errorBlock3.appendChild(error3Tags);
  errorBlock3.appendChild(error3Message);

  const metaRow = createJsonRenderNestedElement('api-validation-errors-meta-row', 'smz.row');

  metaRow.setProps({ gap: 'sm', align: 'center' });

  const metaCorrelation = createJsonRenderNestedElement('api-validation-meta-correlation', 'smz.tag');

  metaCorrelation.setProps({ icon: '🧾', label: '8f3c1d9e…b1a901', tone: 'neutral' });

  const metaVerb = createJsonRenderNestedElement('api-validation-meta-verb', 'smz.tag');

  metaVerb.setProps({ label: 'POST /api/v2/orders', tone: 'info' });

  metaRow.appendChild(metaCorrelation);
  metaRow.appendChild(metaVerb);

  const metaCaption = createJsonRenderNestedElement('api-validation-errors-meta-caption', 'smz.text');

  metaCaption.setProps({
    variant: 'meta',
    text: 'Share the correlation id with support if you need help untangling server-side rules.',
  });

  const linkRow = createJsonRenderNestedElement('api-validation-errors-link-row', 'smz.row');

  linkRow.setProps({ gap: 'md', align: 'center' });

  const linkBack = createJsonRenderNestedElement('api-validation-errors-link-back', 'smz.link');

  linkBack.setProps({
    label: 'Back to the editor with my draft',
    action: {
      type: 'navigate',
      to: '/editor/last-request',
    },
  });

  const linkDocs = createJsonRenderNestedElement('api-validation-errors-link-docs', 'smz.link');

  linkDocs.setProps({
    label: 'How validation errors work',
    action: {
      type: 'navigate',
      to: '/docs/api/validation-errors',
    },
  });

  linkRow.appendChild(linkBack);
  linkRow.appendChild(linkDocs);

  const stack = createJsonRenderNestedElement('api-validation-errors-stack', 'smz.stack');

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
