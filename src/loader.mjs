// loader — fortnite-loadout
export const defaults = {
 quality: 'balanced',
 autosave: true,
};

export function configure(patch = {}) {
 return Object.assign({}, defaults, patch);
}