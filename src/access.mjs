import {normalizeCourseAccess} from './data.mjs';
/**
 * Pure access rules for the static demo. Production must enforce these rules
 * server-side. `now` is an explicit Date, epoch milliseconds, or ISO string;
 * an absent/invalid time cannot confer a time-limited entitlement.
 */

const ALLOWED_REASONS = new Set([
  'admin', 'public', 'free', 'purchase', 'grant', 'subscription',
]);

function timestamp(value) {
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return Date.parse(value);
  return NaN;
}

function hasFutureEnd(endsAt, now) {
  const end = timestamp(endsAt);
  const current = timestamp(now);
  return Number.isFinite(end) && Number.isFinite(current) && end > current;
}

function hasPurchase(user, courseId) {
  return Array.isArray(user.purchases) && user.purchases.includes(courseId);
}

function hasGrant(user, courseId, now) {
  return Array.isArray(user.grants) && user.grants.some(grant =>
    grant?.courseId === courseId &&
    grant.revoked === false &&
    hasFutureEnd(grant.expiresAt, now),
  );
}

function hasSubscription(user, now) {
  const subscription = user.subscription;
  return (subscription?.status === 'active' || subscription?.status === 'canceling') &&
    hasFutureEnd(subscription.endsAt, now);
}

/**
 * Return a stable reason code for course-level access.
 * Allowed: admin, public, free, purchase, grant, subscription.
 * Denied: draft, login_required, purchase_or_subscription_required,
 * unavailable (missing/unsupported course settings).
 * Purchases take precedence over grants and subscriptions in the explanation.
 */
export function getAccessReason(user, course, now) {
  if (user?.role === 'admin') return 'admin';
  if (course?.status === 'draft') return 'draft';
  if (course?.status !== 'published' || course.id == null) return 'unavailable';

  const access=normalizeCourseAccess(course.access);
  if (access === 'public') return 'public';
  if (!['free', 'paid'].includes(access)) return 'unavailable';
  if (!user) return 'login_required';
  if (access === 'free') return 'free';
  if (hasPurchase(user, course.id)) return 'purchase';
  if (hasGrant(user, course.id, now)) return 'grant';
  if (hasSubscription(user, now)) return 'subscription';
  return 'purchase_or_subscription_required';
}

export function canAccessCourse(user, course, now) {
  return ALLOWED_REASONS.has(getAccessReason(user, course, now));
}

export function canAccessLesson(user, course, lesson, now) {
  if (user?.role === 'admin') return true;
  if (course?.status !== 'published' || course.id == null || !lesson) return false;
  return lesson.preview === true || canAccessCourse(user, course, now);
}

export function canAccessResource(user, course, resource, now) {
  if (user?.role === 'admin') return true;
  if (course?.status !== 'published' || course.id == null || !resource) return false;

  switch (resource.access) {
    case 'public': return true;
    case 'free': return Boolean(user);
    case 'course': return canAccessCourse(user, course, now);
    default: return false;
  }
}
