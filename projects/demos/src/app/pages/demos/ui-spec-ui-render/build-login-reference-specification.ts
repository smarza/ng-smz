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
