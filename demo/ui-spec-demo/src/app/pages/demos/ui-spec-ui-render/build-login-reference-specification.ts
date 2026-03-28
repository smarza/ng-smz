import {
  createElement,
  createUiSpecificationDocumentBuilder,
  type JsonRenderSpecificationDocument,
} from '@ngx-smz/ui-spec';

/**
 * Fluent {@link Build()} output semantically matching `assets/ui-spec/login-spec-playground.json` (**FR-009**).
 */
export function buildLoginReferenceSpecificationThroughDocumentBuilder(): JsonRenderSpecificationDocument | null {
  const card = createElement('login-card', 'Card');
  const heading = createElement('login-heading', 'Heading');

  heading.withProps({
    title: 'Welcome back with Fluent Builder',
    subtitle: 'Sign in to continue',
  });

  const form = createElement('login-form', 'Form');

  form.withProps({ formId: 'login-form' });

  const email = createElement('email', 'Input');

  email.withProps({
    type: 'email',
    name: 'email',
    label: 'Email',
    placeholder: 'you@example.com',
    validators: {
      required: true,
      email: true,
    },
  });

  const password = createElement('password', 'Input');

  password.withProps({
    type: 'password',
    name: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    validators: {
      required: true,
    },
  });

  const rememberMe = createElement('rememberMe', 'Checkbox');

  rememberMe.withProps({
    name: 'rememberMe',
    label: 'Remember me',
    defaultValue: true,
  });

  const submit = createElement('submit', 'Button');

  submit.withProps({
    label: 'Sign in',
    variant: 'primary',
    action: {
      type: 'submit',
      formId: 'login-form',
    },
  });

  const forgotPassword = createElement('forgot-password', 'Link');

  forgotPassword.withProps({
    label: 'Forgot password?',
    action: {
      type: 'navigate',
      to: '/forgot-password',
    },
  });

  form.withChild(email);
  form.withChild(password);
  form.withChild(rememberMe);
  form.withChild(submit);
  form.withChild(forgotPassword);

  card.withChild(heading);
  card.withChild(form);


  const documentBuilder = createUiSpecificationDocumentBuilder();

  documentBuilder.setVersion('0.1.0').setRoot(card);

  const built = documentBuilder.Build()();

  if (built === null) {
    return null;
  }

  return built;
}

/**
 * Fluent {@link Build()} output semantically matching `assets/ui-spec/api-validation-errors-spec.json`.
 */
export function buildApiValidationErrorsReferenceSpecificationThroughDocumentBuilder(): JsonRenderSpecificationDocument | null {
  const page = createElement('api-validation-errors-page', 'Page');

  page.withProps({ title: 'Validation errors' });

  const container = createElement('api-validation-errors-layout', 'CenteredContainer');
  const card = createElement('api-validation-errors-card', 'Card');
  const heading = createElement('api-validation-errors-heading', 'Heading');

  heading.withProps({
    title: 'The API left you a punch list',
    subtitle:
      '422 Unprocessable Entity — the payload was readable, the rules were not impressed.',
  });

  card.withProps({ width: 'lg' });

  const statusRow = createElement('api-validation-status-row', 'Row');

  statusRow.withProps({ gap: 'sm', align: 'center' });

  const tagHttp = createElement('api-validation-tag-http', 'Tag');

  tagHttp.withProps({ icon: '🌐', label: 'HTTP 422', tone: 'info' });

  const tagEntity = createElement('api-validation-tag-entity', 'Tag');

  tagEntity.withProps({ label: 'Unprocessable Entity', tone: 'neutral' });

  const tagCount = createElement('api-validation-tag-count', 'Tag');

  tagCount.withProps({ icon: '⛔', label: '3 blocking issues', tone: 'warning' });

  statusRow.withChild(tagHttp);
  statusRow.withChild(tagEntity);
  statusRow.withChild(tagCount);

  const intro = createElement('api-validation-errors-intro', 'Text');

  intro.withProps({
    variant: 'muted',
    text:
      'Think of this as a polite bouncer: authentication is fine, but a few fields still need to match what the contract promises before we persist anything.',
  });

  const sectionLabel = createElement('api-validation-errors-section-label', 'Text');

  sectionLabel.withProps({
    variant: 'emphasis',
    text: 'What to fix (newest first)',
  });

  const errorBlock1 = createElement('api-validation-error-block-1', 'Stack');
  const error1Tags = createElement('api-validation-error-1-tags', 'Row');

  error1Tags.withProps({ gap: 'sm', align: 'center' });

  const error1TagPath = createElement('api-validation-error-1-icon', 'Tag');

  error1TagPath.withProps({ icon: '✉️', label: 'billing/contactEmail', tone: 'info' });

  const error1TagCode = createElement('api-validation-error-1-code', 'Tag');

  error1TagCode.withProps({ label: 'BAD_FORMAT', tone: 'danger' });

  const error1TagSeverity = createElement('api-validation-error-1-severity', 'Tag');

  error1TagSeverity.withProps({ label: 'field', tone: 'warning' });

  const error1Message = createElement('api-validation-error-1-message', 'Text');

  error1Message.withProps({
    variant: 'danger',
    text: '"norbert@" looks like it forgot the domain. The API wants a complete, routable mailbox.',
  });

  error1Tags.withChild(error1TagPath);
  error1Tags.withChild(error1TagCode);
  error1Tags.withChild(error1TagSeverity);

  errorBlock1.withChild(error1Tags);
  errorBlock1.withChild(error1Message);

  const errorBlock2 = createElement('api-validation-error-block-2', 'Stack');
  const error2Tags = createElement('api-validation-error-2-tags', 'Row');

  error2Tags.withProps({ gap: 'sm', align: 'center' });

  const error2TagPath = createElement('api-validation-error-2-icon', 'Tag');

  error2TagPath.withProps({ icon: '👤', label: 'profile/age', tone: 'info' });

  const error2TagCode = createElement('api-validation-error-2-code', 'Tag');

  error2TagCode.withProps({ label: 'MIN_AGE_FOR_PRO', tone: 'neutral' });

  const error2TagSeverity = createElement('api-validation-error-2-severity', 'Tag');

  error2TagSeverity.withProps({ label: 'rule', tone: 'warning' });

  const error2Message = createElement('api-validation-error-2-message', 'Text');

  error2Message.withProps({
    variant: 'danger',
    text: '12 is valid JSON, but this tier requires 18+ for the selected product.',
  });

  error2Tags.withChild(error2TagPath);
  error2Tags.withChild(error2TagCode);
  error2Tags.withChild(error2TagSeverity);

  errorBlock2.withChild(error2Tags);
  errorBlock2.withChild(error2Message);

  const errorBlock3 = createElement('api-validation-error-block-3', 'Stack');
  const error3Tags = createElement('api-validation-error-3-tags', 'Row');

  error3Tags.withProps({ gap: 'sm', align: 'center' });

  const error3TagPath = createElement('api-validation-error-3-icon', 'Tag');

  error3TagPath.withProps({ icon: '📦', label: 'items[0].quantity', tone: 'info' });

  const error3TagCode = createElement('api-validation-error-3-code', 'Tag');

  error3TagCode.withProps({ label: 'INSUFFICIENT_STOCK', tone: 'danger' });

  const error3TagSeverity = createElement('api-validation-error-3-severity', 'Tag');

  error3TagSeverity.withProps({ label: 'inventory', tone: 'neutral' });

  const error3Message = createElement('api-validation-error-3-message', 'Text');

  error3Message.withProps({
    variant: 'danger',
    text: 'You asked for 24; warehouse shows 7 on hand. Lower the quantity or split the line.',
  });

  error3Tags.withChild(error3TagPath);
  error3Tags.withChild(error3TagCode);
  error3Tags.withChild(error3TagSeverity);

  errorBlock3.withChild(error3Tags);
  errorBlock3.withChild(error3Message);

  const metaRow = createElement('api-validation-errors-meta-row', 'Row');

  metaRow.withProps({ gap: 'sm', align: 'center' });

  const metaCorrelation = createElement('api-validation-meta-correlation', 'Tag');

  metaCorrelation.withProps({ icon: '🧾', label: '8f3c1d9e…b1a901', tone: 'neutral' });

  const metaVerb = createElement('api-validation-meta-verb', 'Tag');

  metaVerb.withProps({ label: 'POST /api/v2/orders', tone: 'info' });

  metaRow.withChild(metaCorrelation);
  metaRow.withChild(metaVerb);

  const metaCaption = createElement('api-validation-errors-meta-caption', 'Text');

  metaCaption.withProps({
    variant: 'meta',
    text: 'Share the correlation id with support if you need help untangling server-side rules.',
  });

  const linkRow = createElement('api-validation-errors-link-row', 'Row');

  linkRow.withProps({ gap: 'md', align: 'center' });

  const linkBack = createElement('api-validation-errors-link-back', 'Link');

  linkBack.withProps({
    label: 'Back to the editor with my draft',
    action: {
      type: 'navigate',
      to: '/editor/last-request',
    },
  });

  const linkDocs = createElement('api-validation-errors-link-docs', 'Link');

  linkDocs.withProps({
    label: 'How validation errors work',
    action: {
      type: 'navigate',
      to: '/docs/api/validation-errors',
    },
  });

  linkRow.withChild(linkBack);
  linkRow.withChild(linkDocs);

  const stack = createElement('api-validation-errors-stack', 'Stack');

  stack.withChild(statusRow);
  stack.withChild(intro);
  stack.withChild(sectionLabel);
  stack.withChild(errorBlock1);
  stack.withChild(errorBlock2);
  stack.withChild(errorBlock3);
  stack.withChild(metaRow);
  stack.withChild(metaCaption);
  stack.withChild(linkRow);

  card.withChild(heading);
  card.withChild(stack);

  container.withChild(card);
  page.withChild(container);

  const documentBuilder = createUiSpecificationDocumentBuilder();

  documentBuilder.setVersion('0.1.0').setRoot(page);

  const built = documentBuilder.Build()();

  if (built === null) {
    return null;
  }

  return built;
}
