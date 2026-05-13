export function procitajTreningIzForme(form) {
    const podaci = new FormData(form)

    return {
        datum: podaci.get('datum'),
        trening: podaci.get('trening'),
        intenzitet: podaci.get('intenzitet'),
        zapazanja: podaci.get('zapazanja')?.trim() || null,
        zadovoljstvo: podaci.get('zadovoljstvo'),
    }
}
