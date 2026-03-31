import {
  createUiSpecificationDocumentBuilder,
  type JsonRenderSpecificationDocument,
} from '@ngx-smz/ui-spec';

/**
 * Fluent {@link build()} output semantically matching `assets/ui-spec/login-spec-playground.json` (**FR-009**).
 */
export function buildLoginReferenceSpecificationThroughDocumentBuilder(): JsonRenderSpecificationDocument | null {
  return createUiSpecificationDocumentBuilder()
    .setVersion('0.1.0')
    .setState({
      form: {
        email: '',
        password: '',
        rememberMe: true,
      },
    })
    .root('login-card', 'Card', (card) => {
      card.child('login-heading', 'Heading', (heading) => {
        heading.withProps({
          title: 'Welcome back with Fluent Builder',
          subtitle: 'Sign in to continue',
        });
      });

      card.child('login-form', 'Form', (form) => {
        form.withProps({ formId: 'login-form' });

        form.child('email', 'Input', (email) => {
          email.withProps({
            type: 'email',
            name: 'email',
            label: 'Email',
            placeholder: 'you@example.com',
            value: { $bindState: '/form/email' },
            validators: {
              required: true,
              email: true,
            },
          });
        });

        form.child('password', 'Input', (password) => {
          password.withProps({
            type: 'password',
            name: 'password',
            label: 'Password',
            placeholder: 'Enter your password',
            value: { $bindState: '/form/password' },
            validators: {
              required: true,
            },
          });
        });

        form.child('rememberMe', 'Checkbox', (rememberMe) => {
          rememberMe.withProps({
            name: 'rememberMe',
            label: 'Remember me',
            checked: { $bindState: '/form/rememberMe' },
          });
        });

        form.child('submit', 'Button', (submit) => {
          submit.withProps({
            label: 'Sign in',
            variant: 'primary',
            action: {
              name: 'submit_form',
              params: { formId: 'login-form' },
            },
          });
        });

        form.child('forgot-password', 'Link', (forgotPassword) => {
          forgotPassword.withProps({
            label: 'Forgot password?',
            action: {
              name: 'navigate',
              params: { to: '/forgot-password' },
            },
          });
        });
      });
    })
    .build();
}

/**
 * Fluent {@link build()} output semantically matching `assets/ui-spec/api-validation-errors-spec.json`.
 */
export function buildApiValidationErrorsReferenceSpecificationThroughDocumentBuilder(): JsonRenderSpecificationDocument | null {
  return createUiSpecificationDocumentBuilder()
    .setVersion('0.1.0')
    .root('api-validation-errors-page', 'Page', (page) => {
      page.withProps({ title: 'Validation errors' });

      page.child('api-validation-errors-layout', 'CenteredContainer', (container) => {
        container.child('api-validation-errors-card', 'Card', (card) => {
          card.withProps({ width: 'lg' });

          card.child('api-validation-errors-heading', 'Heading', (heading) => {
            heading.withProps({
              title: 'The API left you a punch list',
              subtitle:
                '422 Unprocessable Entity — the payload was readable, the rules were not impressed.',
            });
          });

          card.child('api-validation-errors-stack', 'Stack', (stack) => {
            stack.child('api-validation-status-row', 'Row', (statusRow) => {
              statusRow.withProps({ gap: 'sm', align: 'center' });

              statusRow.child('api-validation-tag-http', 'Tag', (tagHttp) => {
                tagHttp.withProps({ icon: '🌐', label: 'HTTP 422', tone: 'info' });
              });

              statusRow.child('api-validation-tag-entity', 'Tag', (tagEntity) => {
                tagEntity.withProps({ label: 'Unprocessable Entity', tone: 'neutral' });
              });

              statusRow.child('api-validation-tag-count', 'Tag', (tagCount) => {
                tagCount.withProps({ icon: '⛔', label: '3 blocking issues', tone: 'warning' });
              });
            });

            stack.child('api-validation-errors-intro', 'Text', (intro) => {
              intro.withProps({
                variant: 'muted',
                text:
                  'Think of this as a polite bouncer: authentication is fine, but a few fields still need to match what the contract promises before we persist anything.',
              });
            });

            stack.child('api-validation-errors-section-label', 'Text', (sectionLabel) => {
              sectionLabel.withProps({
                variant: 'emphasis',
                text: 'What to fix (newest first)',
              });
            });

            stack.child('api-validation-error-block-1', 'Stack', (errorBlock1) => {
              errorBlock1.child('api-validation-error-1-tags', 'Row', (error1Tags) => {
                error1Tags.withProps({ gap: 'sm', align: 'center' });

                error1Tags.child('api-validation-error-1-icon', 'Tag', (error1TagPath) => {
                  error1TagPath.withProps({ icon: '✉️', label: 'billing/contactEmail', tone: 'info' });
                });

                error1Tags.child('api-validation-error-1-code', 'Tag', (error1TagCode) => {
                  error1TagCode.withProps({ label: 'BAD_FORMAT', tone: 'danger' });
                });

                error1Tags.child('api-validation-error-1-severity', 'Tag', (error1TagSeverity) => {
                  error1TagSeverity.withProps({ label: 'field', tone: 'warning' });
                });
              });

              errorBlock1.child('api-validation-error-1-message', 'Text', (error1Message) => {
                error1Message.withProps({
                  variant: 'danger',
                  text: '"norbert@" looks like it forgot the domain. The API wants a complete, routable mailbox.',
                });
              });
            });

            stack.child('api-validation-error-block-2', 'Stack', (errorBlock2) => {
              errorBlock2.child('api-validation-error-2-tags', 'Row', (error2Tags) => {
                error2Tags.withProps({ gap: 'sm', align: 'center' });

                error2Tags.child('api-validation-error-2-icon', 'Tag', (error2TagPath) => {
                  error2TagPath.withProps({ icon: '👤', label: 'profile/age', tone: 'info' });
                });

                error2Tags.child('api-validation-error-2-code', 'Tag', (error2TagCode) => {
                  error2TagCode.withProps({ label: 'MIN_AGE_FOR_PRO', tone: 'neutral' });
                });

                error2Tags.child('api-validation-error-2-severity', 'Tag', (error2TagSeverity) => {
                  error2TagSeverity.withProps({ label: 'rule', tone: 'warning' });
                });
              });

              errorBlock2.child('api-validation-error-2-message', 'Text', (error2Message) => {
                error2Message.withProps({
                  variant: 'danger',
                  text: '12 is valid JSON, but this tier requires 18+ for the selected product.',
                });
              });
            });

            stack.child('api-validation-error-block-3', 'Stack', (errorBlock3) => {
              errorBlock3.child('api-validation-error-3-tags', 'Row', (error3Tags) => {
                error3Tags.withProps({ gap: 'sm', align: 'center' });

                error3Tags.child('api-validation-error-3-icon', 'Tag', (error3TagPath) => {
                  error3TagPath.withProps({ icon: '📦', label: 'items[0].quantity', tone: 'info' });
                });

                error3Tags.child('api-validation-error-3-code', 'Tag', (error3TagCode) => {
                  error3TagCode.withProps({ label: 'INSUFFICIENT_STOCK', tone: 'danger' });
                });

                error3Tags.child('api-validation-error-3-severity', 'Tag', (error3TagSeverity) => {
                  error3TagSeverity.withProps({ label: 'inventory', tone: 'neutral' });
                });
              });

              errorBlock3.child('api-validation-error-3-message', 'Text', (error3Message) => {
                error3Message.withProps({
                  variant: 'danger',
                  text: 'You asked for 24; warehouse shows 7 on hand. Lower the quantity or split the line.',
                });
              });
            });

            stack.child('api-validation-errors-meta-row', 'Row', (metaRow) => {
              metaRow.withProps({ gap: 'sm', align: 'center' });

              metaRow.child('api-validation-meta-correlation', 'Tag', (metaCorrelation) => {
                metaCorrelation.withProps({ icon: '🧾', label: '8f3c1d9e…b1a901', tone: 'neutral' });
              });

              metaRow.child('api-validation-meta-verb', 'Tag', (metaVerb) => {
                metaVerb.withProps({ label: 'POST /api/v2/orders', tone: 'info' });
              });
            });

            stack.child('api-validation-errors-meta-caption', 'Text', (metaCaption) => {
              metaCaption.withProps({
                variant: 'meta',
                text: 'Share the correlation id with support if you need help untangling server-side rules.',
              });
            });

            stack.child('api-validation-errors-link-row', 'Row', (linkRow) => {
              linkRow.withProps({ gap: 'md', align: 'center' });

              linkRow.child('api-validation-errors-link-back', 'Link', (linkBack) => {
                linkBack.withProps({
                  label: 'Back to the editor with my draft',
                  action: {
                    name: 'navigate',
                    params: { to: '/editor/last-request' },
                  },
                });
              });

              linkRow.child('api-validation-errors-link-docs', 'Link', (linkDocs) => {
                linkDocs.withProps({
                  label: 'How validation errors work',
                  action: {
                    name: 'navigate',
                    params: { to: '/docs/api/validation-errors' },
                  },
                });
              });
            });
          });
        });
      });
    })
    .build();
}
