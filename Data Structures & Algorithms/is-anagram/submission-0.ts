class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;

        const m = new Map<string, number>();
        const n = new Map<string, number>();

        for (let i = 0; i < s.length; i++) {
            m.set(s[i], (m.get(s[i]) || 0) + 1);
            n.set(t[i], (n.get(t[i]) || 0) + 1);
        }
        for (const k of m.keys()) {
            if (m.get(k) !== n.get(k)) {
                return false;
            }
        }
        return true;
    }
}
