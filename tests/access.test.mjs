import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canAccessCourse,
  canAccessLesson,
  canAccessResource,
  getAccessReason,
} from '../src/access.mjs';

const NOW = '2026-12-03T16:00:00.000Z';
const BEFORE = '2026-12-03T15:59:59.999Z';
const AFTER = '2026-12-03T16:00:00.001Z';

const course = (access = 'paid', overrides = {}) => ({
  id: 'anatomy', status: 'published', access, ...overrides,
});
const learner = (overrides = {}) => ({
  id: 'demo-learner', role: 'learner', subscription: null,
  purchases: [], grants: [], ...overrides,
});
const subscriber = (status = 'active', endsAt = AFTER, overrides = {}) => learner({
  subscription: { status, endsAt }, ...overrides,
});
const grant = (overrides = {}) => ({
  id: 'grant-1', courseId: 'anatomy', expiresAt: AFTER, revoked: false, ...overrides,
});
const preview = { preview: true };
const fullLesson = { preview: false };
const publicResource = { access: 'public' };
const freeResource = { access: 'free' };
const courseResource = { access: 'course' };

test('published public courses, lessons and course resources are open to guests', () => {
  const item = course('public');
  assert.equal(canAccessCourse(null, item, NOW), true);
  assert.equal(canAccessLesson(null, item, fullLesson, NOW), true);
  assert.equal(canAccessResource(null, item, courseResource, NOW), true);
  assert.equal(getAccessReason(null, item, NOW), 'public');
});

test('registered-free courses require login, including full lessons and course resources', () => {
  const item = course('free');
  for (const user of [null, learner()]) {
    const expected = Boolean(user);
    assert.equal(canAccessCourse(user, item, NOW), expected);
    assert.equal(canAccessLesson(user, item, fullLesson, NOW), expected);
    assert.equal(canAccessResource(user, item, courseResource, NOW), expected);
    assert.equal(getAccessReason(user, item, NOW), user ? 'free' : 'login_required');
  }
});

for (const status of ['active', 'canceling']) {
  for (const [label, endsAt, expected] of [
    ['before expiry', AFTER, true],
    ['at expiry', NOW, false],
    ['after expiry', BEFORE, false],
  ]) {
    test(`${status} subscription ${label} observes the exact boundary`, () => {
      const user = subscriber(status, endsAt);
      const item = course();
      assert.equal(canAccessCourse(user, item, NOW), expected);
      assert.equal(canAccessLesson(user, item, fullLesson, NOW), expected);
      assert.equal(canAccessResource(user, item, courseResource, NOW), expected);
      assert.equal(getAccessReason(user, item, NOW), expected ? 'subscription' : 'purchase_or_subscription_required');
    });
  }
}

test('expired subscription status is denied even when its end date is in the future', () => {
  assert.equal(canAccessCourse(subscriber('expired'), course(), NOW), false);
});

test('membership opens every published paid course, including legacy paid categories', () => {
  for (const access of ['paid','member','purchase']) {
    const user = subscriber();
    const item = course(access);
    assert.equal(canAccessCourse(user, item, NOW), true);
    assert.equal(canAccessLesson(user, item, fullLesson, NOW), true);
    assert.equal(canAccessResource(user, item, courseResource, NOW), true);
    assert.equal(getAccessReason(user, item, NOW), 'subscription');
  }
});

test('purchases survive subscription expiry and cancellation for unified and legacy paid courses', () => {
  for (const access of ['paid', 'member', 'purchase']) {
    for (const subscription of [
      null,
      { status: 'active', endsAt: BEFORE },
      { status: 'expired', endsAt: BEFORE },
      { status: 'canceling', endsAt: NOW },
    ]) {
      const user = learner({ subscription, purchases: ['anatomy'] });
      const item = course(access);
      assert.equal(canAccessCourse(user, item, NOW), true);
      assert.equal(canAccessLesson(user, item, fullLesson, NOW), true);
      assert.equal(canAccessResource(user, item, courseResource, NOW), true);
      assert.equal(getAccessReason(user, item, NOW), 'purchase');
    }
  }
});

test('purchases apply only to the exact course ID', () => {
  const user = learner({ purchases: ['different-course'] });
  assert.equal(canAccessCourse(user, course(), NOW), false);
  assert.equal(canAccessCourse(user, course('purchase'), NOW), false);
});

test('removing a purchase removes that entitlement without removing an independent subscription', () => {
  const purchased = learner({ purchases: ['anatomy'] });
  const removed = learner();
  assert.equal(canAccessCourse(purchased, course('purchase'), NOW), true);
  assert.equal(canAccessCourse(removed, course('purchase'), NOW), false);
  assert.equal(canAccessCourse(subscriber(), course(), NOW), true);
});

test('valid scoped grants unlock paid courses and their content', () => {
  const user = learner({ grants: [grant()] });
  for (const access of ['paid', 'member', 'purchase']) {
    const item = course(access);
    assert.equal(canAccessCourse(user, item, NOW), true);
    assert.equal(canAccessLesson(user, item, fullLesson, NOW), true);
    assert.equal(canAccessResource(user, item, courseResource, NOW), true);
    assert.equal(getAccessReason(user, item, NOW), 'grant');
  }
});

for (const [label, overrides] of [
  ['expired', { expiresAt: BEFORE }],
  ['exactly expired', { expiresAt: NOW }],
  ['revoked', { revoked: true }],
  ['different course', { courseId: 'other' }],
  ['invalid expiry', { expiresAt: 'invalid' }],
  ['missing expiry', { expiresAt: undefined }],
]) {
  test(`${label} grants do not unlock paid courses`, () => {
    const user = learner({ grants: [grant(overrides)] });
    assert.equal(canAccessCourse(user, course(), NOW), false);
    assert.equal(canAccessCourse(user, course('purchase'), NOW), false);
  });
}

test('one valid grant works alongside revoked, expired and unrelated grants', () => {
  const user = learner({ grants: [
    grant({ revoked: true }),
    grant({ expiresAt: BEFORE }),
    grant({ courseId: 'other' }),
    grant({ id: 'valid-grant' }),
  ] });
  assert.equal(canAccessCourse(user, course(), NOW), true);
});

test('grant expiry or revocation preserves an independent purchase', () => {
  for (const overrides of [{ expiresAt: NOW }, { revoked: true }]) {
    const user = learner({ purchases: ['anatomy'], grants: [grant(overrides)] });
    assert.equal(canAccessCourse(user, course('purchase'), NOW), true);
    assert.equal(getAccessReason(user, course('purchase'), NOW), 'purchase');
  }
});

test('grant revocation preserves an independent member subscription', () => {
  const user = subscriber('active', AFTER, { grants: [grant({ revoked: true })] });
  assert.equal(canAccessCourse(user, course(), NOW), true);
  assert.equal(getAccessReason(user, course(), NOW), 'subscription');
});

test('guests and free learners can preview published locked courses without full entitlement', () => {
  for (const access of ['free', 'paid', 'member', 'purchase']) {
    const item = course(access);
    assert.equal(canAccessLesson(null, item, preview, NOW), true);
    assert.equal(canAccessCourse(null, item, NOW), false);
    assert.equal(canAccessResource(null, item, courseResource, NOW), false);
  }
  for (const access of ['paid', 'member', 'purchase']) {
    const item = course(access);
    assert.equal(canAccessLesson(learner(), item, preview, NOW), true);
    assert.equal(canAccessLesson(learner(), item, fullLesson, NOW), false);
    assert.equal(canAccessResource(learner(), item, courseResource, NOW), false);
  }
});

test('only an explicit boolean preview flag opens a locked lesson', () => {
  for (const lesson of [null, {}, { preview: false }, { preview: 'true' }]) {
    assert.equal(canAccessLesson(null, course(), lesson, NOW), false);
  }
});

test('public and free resources are independent of course entitlement on published courses', () => {
  for (const access of ['public', 'free', 'paid', 'member', 'purchase']) {
    const item = course(access);
    assert.equal(canAccessResource(null, item, publicResource, NOW), true);
    assert.equal(canAccessResource(null, item, freeResource, NOW), false);
    assert.equal(canAccessResource(learner(), item, publicResource, NOW), true);
    assert.equal(canAccessResource(learner(), item, freeResource, NOW), true);
  }
});

test('drafts deny every learner pathway, including previews and open resources', () => {
  const users = [
    null,
    learner(),
    subscriber(),
    learner({ purchases: ['anatomy'] }),
    learner({ grants: [grant()] }),
  ];
  for (const access of ['public', 'free', 'paid', 'member', 'purchase']) {
    const item = course(access, { status: 'draft' });
    for (const user of users) {
      assert.equal(canAccessCourse(user, item, NOW), false);
      assert.equal(getAccessReason(user, item, NOW), 'draft');
      for (const lesson of [preview, fullLesson]) {
        assert.equal(canAccessLesson(user, item, lesson, NOW), false);
      }
      for (const resource of [publicResource, freeResource, courseResource]) {
        assert.equal(canAccessResource(user, item, resource, NOW), false);
      }
    }
  }
});

test('admins can access published and draft content without any paid entitlement', () => {
  const user = { id: 'demo-admin', role: 'admin' };
  for (const status of ['published', 'draft']) {
    for (const access of ['public', 'free', 'paid', 'member', 'purchase']) {
      const item = course(access, { status });
      assert.equal(canAccessCourse(user, item, NOW), true);
      assert.equal(getAccessReason(user, item, NOW), 'admin');
      for (const lesson of [preview, fullLesson]) {
        assert.equal(canAccessLesson(user, item, lesson, NOW), true);
      }
      for (const resource of [publicResource, freeResource, courseResource]) {
        assert.equal(canAccessResource(user, item, resource, NOW), true);
      }
    }
  }
});

test('Date, epoch milliseconds and ISO now values share the same expiry boundary', () => {
  const user = subscriber();
  const granted = learner({ grants: [grant()] });
  for (const now of [NOW, new Date(NOW), Date.parse(NOW)]) {
    assert.equal(canAccessCourse(user, course(), now), true);
    assert.equal(canAccessCourse(granted, course(), now), true);
  }
  for (const now of [AFTER, new Date(AFTER), Date.parse(AFTER)]) {
    assert.equal(canAccessCourse(user, course(), now), false);
    assert.equal(canAccessCourse(granted, course(), now), false);
  }
});

test('time-limited entitlements fail closed for invalid or missing time values', () => {
  for (const now of [undefined, null, 'invalid', NaN, Infinity, new Date('invalid')]) {
    assert.equal(canAccessCourse(subscriber(), course(), now), false);
    assert.equal(canAccessCourse(learner({ grants: [grant()] }), course(), now), false);
  }
  for (const endsAt of [undefined, null, 'invalid', NaN, Infinity]) {
    const user = learner({ subscription: { status: 'active', endsAt } });
    assert.equal(canAccessCourse(user, course(), NOW), false);
    assert.equal(canAccessCourse(learner({ grants: [grant({ expiresAt: endsAt })] }), course(), NOW), false);
  }
});

test('missing optional entitlement collections do not grant access or throw', () => {
  const user = { id: 'minimal-learner', role: 'learner' };
  assert.equal(canAccessCourse(user, course(), NOW), false);
  assert.equal(canAccessCourse(user, course('free'), NOW), true);
});

test('missing content and unsupported access settings fail closed for learners', () => {
  const user = learner();
  for (const item of [null, {}, course('unknown'), course('member', { status: 'unknown' })]) {
    assert.equal(canAccessCourse(user, item, NOW), false);
    assert.equal(getAccessReason(user, item, NOW), 'unavailable');
  }
  assert.equal(canAccessLesson(user, null, preview, NOW), false);
  assert.equal(canAccessResource(user, null, publicResource, NOW), false);
  assert.equal(canAccessResource(user, course('public'), null, NOW), false);
  assert.equal(canAccessResource(user, course('public'), { access: 'unknown' }, NOW), false);
});

test('reason codes distinguish sign-in and paid-access requirements', () => {
  for (const access of ['free', 'paid', 'member', 'purchase']) {
    assert.equal(getAccessReason(null, course(access), NOW), 'login_required');
  }
  assert.equal(getAccessReason(learner(), course(), NOW), 'purchase_or_subscription_required');
  assert.equal(getAccessReason(learner(), course('purchase'), NOW), 'purchase_or_subscription_required');
});

test('functions are deterministic and do not mutate frozen inputs or the supplied Date', () => {
  const user = Object.freeze(learner({
    subscription: Object.freeze({ status: 'active', endsAt: AFTER }),
    purchases: Object.freeze([]),
    grants: Object.freeze([Object.freeze(grant({ courseId: 'other' }))]),
  }));
  const item = Object.freeze(course());
  const lesson = Object.freeze({ ...fullLesson });
  const resource = Object.freeze({ ...courseResource });
  const now = new Date(NOW);
  const snapshot = JSON.stringify({ user, item, lesson, resource, now });
  for (let run = 0; run < 2; run++) {
    assert.equal(canAccessCourse(user, item, now), true);
    assert.equal(canAccessLesson(user, item, lesson, now), true);
    assert.equal(canAccessResource(user, item, resource, now), true);
    assert.equal(getAccessReason(user, item, now), 'subscription');
  }
  assert.equal(JSON.stringify({ user, item, lesson, resource, now }), snapshot);
});
