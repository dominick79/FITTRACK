import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { RouteNames } from '../../constants'
import TreningService from '../../services/treninzi/TreningService'
import TreningForma from './TreningForma'
import { procitajTreningIzForme } from './treningFormaUtils'

export default function TreningPromjena() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [treningZapis, setTreningZapis] = useState(null)

    useEffect(() => {
        TreningService.getById(id).then(odgovor => {
            if (!odgovor.success) {
                alert('Nije implementiran servis')
                return
            }
            setTreningZapis(odgovor.data)
        })
    }, [id])

    async function promjeni(podaci) {
        await TreningService.promjeni(id, podaci).then(odgovor => {
            if (!odgovor.success) {
                alert('Nije implementiran servis')
                return
            }
            navigate(RouteNames.TRENINZI)
        })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        promjeni(procitajTreningIzForme(e.target))
    }

    if (!treningZapis) return <p className="mt-4 text-muted">Učitavanje...</p>

    return (
        <TreningForma
            naslov="Uredi trening"
            treningZapis={treningZapis}
            submitTekst="Spremi promjene"
            onSubmit={odradiSubmit}
        />
    )
}
