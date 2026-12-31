/* Crusade Britain county pack runtime: C4/C5 design-proof code.
 * Data-only by default. No game build, assets, network access, or version
 * mutation. Silences, district gates and save restoration remain host-owned.
 */
(function (root) {
  'use strict';

  var packs = Object.create(null);

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function validate(pack) {
    var errors = [];
    if (!pack || typeof pack !== 'object') return ['pack must be an object'];
    if (pack.schemaVersion !== '1.0') errors.push('schemaVersion must be 1.0');
    if (pack.cost !== 0) errors.push('cost must be 0');
    if (pack.canon !== 'locked') errors.push('canon must be locked');
    if (!Array.isArray(pack.districtOrder) || pack.districtOrder.length < 2)
      errors.push('districtOrder must contain at least two districts');
    if (!Array.isArray(pack.districts) ||
        pack.districts.length !== pack.districtOrder.length)
      errors.push('district list must match districtOrder');
    if (pack.silence && (pack.silence.hpLoss !== 0 || pack.silence.movementSlow !== 0))
      errors.push('Silence must have zero HP loss and movement slow');
    if (pack.perf &&
        (pack.perf.mediumMaxCalls > 60 || pack.perf.mediumMaxTris > 150000 ||
         pack.perf.districtMaxCalls > 14 || pack.perf.districtMaxTris > 60000 ||
         pack.perf.potatoMaxCalls > 40 || pack.perf.potatoMaxTris > 60000))
      errors.push('frame or district budget exceeded');
    if (pack.doors &&
        (pack.doors.bottomPrompts !== false || pack.doors.fadeForOrdinaryDoors !== false))
      errors.push('ordinary doors must be prompt-free and fade-free');
    if (pack.attribution && pack.attribution.osm !== '© OpenStreetMap contributors')
      errors.push('OpenStreetMap attribution missing');
    return errors;
  }

  function register(pack) {
    var errors = validate(pack);
    if (errors.length) return { ok: false, errors: errors };
    if (!pack.packId) return { ok: false, errors: ['packId is required'] };
    packs[pack.packId] = clone(pack);
    return { ok: true, packId: pack.packId };
  }

  function get(packId) {
    return packs[packId] ? clone(packs[packId]) : null;
  }

  function list() {
    return Object.keys(packs).sort();
  }

  function district(packId, districtId) {
    var pack = get(packId);
    if (!pack) return null;
    var match = pack.districts.filter(function (item) {
      return item.id === districtId;
    })[0];
    return match ? clone(match) : null;
  }

  function canEnter(packId, districtId, routeState) {
    var pack = get(packId);
    if (!pack) return { ok: false, reason: 'unknown_pack' };
    var index = pack.districtOrder.indexOf(districtId);
    if (index < 0) return { ok: false, reason: 'unknown_district' };
    if (index === 0) return { ok: true, reason: 'first_district' };
    var state = routeState || {};
    var previous = pack.districtOrder[index - 1];
    if (state.previousUnlocked === false) {
      return { ok: false, reason: 'previous_district_locked' };
    }
    if (Array.isArray(state.freedDistricts) &&
        state.freedDistricts.indexOf(previous) < 0) {
      return { ok: false, reason: 'previous_district_unfreed' };
    }
    return { ok: true, reason: 'route_open' };
  }

  var api = {
    validate: validate,
    register: register,
    get: get,
    list: list,
    district: district,
    canEnter: canEnter
  };

  root.CBCountyPacks = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
