import { treninzi } from './TreningPodaci'

function generirajId() {
    return Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 5).toUpperCase()
}

function nadiIndex(id) {
    return treninzi.findIndex(t => t.id === id)
}

async function get() {
    return { success: true, data: [...treninzi] }
}

async function getById(id) {
    return { success: true, data: treninzi.find(t => t.id === id) }
}

async function dodaj(trening) {
    trening.id = generirajId()
    trening.kreiranAt = new Date().toISOString()
    treninzi.unshift(trening)
    return { success: true }
}

async function promjeni(id, trening) {
    const index = nadiIndex(id)
    treninzi[index] = { ...treninzi[index], ...trening }
    return { success: true }
}

async function obrisi(id) {
    const index = nadiIndex(id)
    treninzi.splice(index, 1)
    return { success: true }
}

export default {
    get,
    getById,
    dodaj,
    promjeni,
    obrisi,
}
