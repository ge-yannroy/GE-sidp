/**
 * Retourne la chaîne de caractères donnée normalisée (retire uniquement les diacritiques).
 * @param str la chaîne de caractère à normaliser
 * @return la chaîne de caractères normalisée
 */
export function normalizeString(str) {
    if (!str) {
        return str;
    }
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
