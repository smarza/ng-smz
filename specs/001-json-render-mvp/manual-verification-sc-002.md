# Manual verification: SC-002 (first-attempt task success)

**Success criterion**: In usability testing or structured walkthroughs, **at least 90%** of participants asked to complete the login task (valid email format, password, submit) succeed on the **first attempt** without assistance unrelated to credentials.

**Scope**: This checklist records **manual / out-of-band** evidence for [spec.md](./spec.md) **SC-002**. It is **not** automated in CI.

## When to run

- After the **demos** json-render route is stable and documented in [quickstart.md](./quickstart.md).
- Before tagging a release that advertises `@ngx-smz/ui-spec-render` MVP to integrators or pilot users.

## Participant instructions (template)

Give each participant:

1. Link to the demos app (e.g. `http://localhost:4105/.../json-render` or deployed equivalent).
2. Task: *Using only the on-screen login form, enter a valid email, a password, and submit successfully (mock / no real auth).* Optional: toggle “remember me” if visible.
3. Definition of **success**: Submit produces the expected host-visible outcome (e.g. structured `action` in demo logging) **on the first try** without hints beyond credential format rules.

## Recorder checklist

For each session, record:

- [ ] Participant identifier (anonymous code is fine).
- [ ] First-attempt success (yes / no).
- [ ] If no: reason category (UI confusion, validation unclear, keyboard blocker, spec/demo bug, **assistance unrelated to credentials** — does **not** count against SC-002 per spec).

## Roll-up

- [ ] Total participants: **\_\_**
- [ ] First-attempt successes: **\_\_**
- [ ] Computed rate: **\_\_%** (must be **≥ 90%** to meet SC-002).

**Sign-off**

| Role        | Name | Date       | Notes |
|------------|------|------------|-------|
| Facilitator |      |            |       |
