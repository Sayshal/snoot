/**
 * Shared helpers.
 * @module Utils
 * @author Tyler
 */

/**
 * Resolve the plural form of a localization key.
 * @param {string} base - Key without its plural suffix.
 * @param {number} count - Count that selects the form.
 * @returns {string} Suffixed key.
 */
export function pluralKey(base, count) {
  const key = `${base}.${game.i18n.pluralRules.select(count)}`;
  return game.i18n.has(key) ? key : `${base}.other`;
}
