const KLJUC = 'fittrack-treninzi'

function ucitaj() {
    return JSON.parse(localStorage.getItem(KLJUC) || '[]')
}

function spremi(treninzi) {
    localStorage.setItem(KLJUC, JSON.stringify(treninzi))
}

function generirajId() {
    return Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 5).toUpperCase()
}

async function get() {
    return { success: true, data: ucitaj() }
}

async function getById(id) {
    const treninzi = ucitaj()
    return { success: true, data: treninzi.find(t => t.id === id) }
}

async function dodaj(trening) {
    const treninzi = ucitaj()
    trening.id = generirajId()
    trening.kreiranAt = new Date().toISOString()
    treninzi.unshift(trening)
    spremi(treninzi)
    return { success: true }
}

async function promjeni(id, trening) {
    const treninzi = ucitaj()
    const index = treninzi.findIndex(t => t.id === id)
    treninzi[index] = { ...treninzi[index], ...trening }
    spremi(treninzi)
    return { success: true }
}

async function obrisi(id) {
    spremi(ucitaj().filter(t => t.id !== id))
    return { success: true }
}

export default {
    get,
    getById,
    dodaj,
    promjeni,
    obrisi,
}
