import { DATA_SOURCE } from '../../constants'
import TreningServiceLocalStorage from './TreningServiceLocalStorage'
import TreningServiceMemorija from './TreningServiceMemorija'

let Servis

switch (DATA_SOURCE) {
    case 'memorija':
        Servis = TreningServiceMemorija
        break
    case 'localStorage':
        Servis = TreningServiceLocalStorage
        break
    default:
        Servis = null
}

export default Servis
