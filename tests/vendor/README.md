# DOM test dependency

`linkedom.mjs` is the standalone worker build from the official WebReflection/linkedom repository. It is used only by the DOM interaction tests, never shipped in the demo or loaded by the application.

- Source: https://github.com/WebReflection/linkedom/blob/master/worker.js
- Retrieved: 2026-12-03
- Git blob SHA: fa7dc792b82e558ed5265cbe5b175e7a859264cf
- License: MIT; original notice preserved in LICENSE.linkedom.

Vendored because the execution environment cannot resolve the npm registry. The test harness supplies browser-like location, storage, form serialization and focus state. It does not implement a CSS layout engine, real native file picking, browser constraint validation or real browser navigation/networking. It cannot establish visual, responsive or browser E2E correctness.
