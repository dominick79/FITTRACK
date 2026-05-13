import { useNavigate } from 'react-router-dom'
import { RouteNames } from '../../constants'
import TreningService from '../../services/treninzi/TreningService'
import TreningForma from './TreningForma'
import { procitajTreningIzForme } from './treningFormaUtils'

export default function TreningNovo() {
    const navigate = useNavigate()

    async function dodaj(trening) {
        await TreningService.dodaj(trening).then(odgovor => {
            if (!odgovor.success) {
                alert('Nije implementiran servis')
                return
            }
            navigate(RouteNames.TRENINZI)
        })
    }

    function odradiSubmit(e) {
        e.preventDefault()
        dodaj(procitajTreningIzForme(e.target))
    }

    return (
        <TreningForma
            naslov="Novi trening"
            submitTekst="Spremi trening"
            onSubmit={odradiSubmit}
        />
    )
}
