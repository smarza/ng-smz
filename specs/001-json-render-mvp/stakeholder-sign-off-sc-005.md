# Stakeholder sign-off: SC-005 (MVP scope / FR-013)

**Success criterion**: Stakeholder review confirms the MVP does **not** claim support for any item listed as out of scope in **FR-013** (scope boundary check).

**Reference**: [spec.md](./spec.md) **FR-013** and **SC-005**.

This document is **not** automated in CI. Complete it when product or engineering stakeholders agree the shipped MVP messaging matches the bounded scope.

## Out-of-scope inventory (FR-013)

Confirm the following remain **explicitly out of scope** for this MVP in external-facing materials (README, changelog highlights, sales/demo scripts) unless a future spec promotes them:

- Tables, dialogs, wizards
- Remote datasources, async option loading
- Complex conditional UI, advanced expressions
- Streaming or LLM integration, OpenUI import, visual schema builders
- Arbitrary extensible catalogs
- SSR of the renderer, automatic state persistence
- Real authentication, async validation, social login, MFA, captcha
- Registration, real password recovery flows
- (and other bullets as listed in **FR-013** in spec.md at sign-off time)

## Review checklist

- [ ] Public docs and package description describe **login reference composition** and **declarative spec** only; no implication of full app builder or FR-013 capabilities.
- [ ] Accessibility is described as **best-effort** per spec; no WCAG Level A/AA certification claim unless a separate compliance initiative exists.
- [ ] Navigation is **app-relative paths only**; no suggestion of arbitrary URL navigation without host handling.

## Sign-off

| Stakeholder role | Name | Date | Approved (Y/N) |
|-----------------|------|------|----------------|
| Product / owner |      |      |                |
| Engineering lead |     |      |                |

**Notes** (scope clarifications, follow-up epics, links to roadmap):

---
