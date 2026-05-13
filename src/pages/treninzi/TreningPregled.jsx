import { useEffect, useState } from 'react'
import { Badge, Button, Card, Col, Modal, Row, Table } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { BsHandThumbsDown, BsHandThumbsUp, BsPencil, BsTrash } from 'react-icons/bs'
import { RouteNames } from '../../constants'
import FormatDatuma from '../../components/FormatDatuma'
import useBreakpoint from '../../hooks/useBreakpoint'
import TreningService from '../../services/treninzi/TreningService'

const TRENING_LABEL = {
    'upper body': 'Upper body',
    'lower body': 'Lower body',
    cardio: 'Cardio',
    other: 'Other',
}

function IntenzitetBadge({ intenzitet }) {
    const variant = intenzitet === 'high' ? 'success' : 'secondary'
    return <Badge bg={variant}>{intenzitet === 'high' ? 'High' : 'Low'}</Badge>
}

function ZadovoljstvoBadge({ zadovoljstvo }) {
    const dobro = zadovoljstvo === 'gore'
    const Ikona = dobro ? BsHandThumbsUp : BsHandThumbsDown
    return (
        <Badge bg={dobro ? 'success' : 'danger'} className="zadovoljstvo-badge">
            <Ikona /> {dobro ? 'Prst gore' : 'Prst dolje'}
        </Badge>
    )
}

function TreningGrid({ treninzi, navigate, zatraziBrisanje }) {
    if (treninzi.length === 0) {
        return (
            <p className="text-center text-muted py-4">
                Nema treninga. <Link to={RouteNames.TRENINZI_NOVO}>Dodajte prvi trening</Link>
            </p>
        )
    }

    return (
        <Row xs={1} sm={2} md={2} lg={3} className="g-3">
            {treninzi.map(t => (
                <Col key={t.id}>
                    <Card className="h-100 trening-card">
                        <Card.Body>
                            <Card.Title style={{ fontSize: '15px' }}>
                                <FormatDatuma datum={t.datum} />
                            </Card.Title>
                            <div className="parametar mb-1">Trening: <strong>{TRENING_LABEL[t.trening] || t.trening}</strong></div>
                            <div className="parametar mb-2">Intenzitet: <IntenzitetBadge intenzitet={t.intenzitet} /></div>
                            <div className="parametar mb-2">Zadovoljstvo: <ZadovoljstvoBadge zadovoljstvo={t.zadovoljstvo} /></div>
                            {t.zapazanja && <p className="text-muted mb-0" style={{ fontSize: '14px', whiteSpace: 'pre-wrap' }}>{t.zapazanja}</p>}
                        </Card.Body>
                        <Card.Footer className="d-flex gap-2">
                            <Button variant="outline-success" size="sm" onClick={() => navigate(`/treninzi/${t.id}`)}>
                                <BsPencil /> Uredi
                            </Button>
                            <Button variant="danger" size="sm" onClick={() => zatraziBrisanje(t)}>
                                <BsTrash /> Obrisi
                            </Button>
                        </Card.Footer>
                    </Card>
                </Col>
            ))}
        </Row>
    )
}

function TreningTablica({ treninzi, navigate, zatraziBrisanje }) {
    return (
        <Table className="trening-table" striped bordered hover responsive>
            <thead>
                <tr>
                    <th>Datum</th>
                    <th>Trening</th>
                    <th>Intenzitet</th>
                    <th>Zapazanja</th>
                    <th>Zadovoljstvo</th>
                    <th>Akcija</th>
                </tr>
            </thead>
            <tbody>
                {treninzi.length === 0 ? (
                    <tr>
                        <td colSpan={6} className="text-center text-muted py-4">
                            Nema treninga. <Link to={RouteNames.TRENINZI_NOVO}>Dodajte prvi trening</Link>
                        </td>
                    </tr>
                ) : (
                    treninzi.map(t => (
                        <tr key={t.id}>
                            <td><FormatDatuma datum={t.datum} /></td>
                            <td>{TRENING_LABEL[t.trening] || t.trening}</td>
                            <td><IntenzitetBadge intenzitet={t.intenzitet} /></td>
                            <td style={{ whiteSpace: 'pre-wrap' }}>{t.zapazanja || <span className="text-muted">-</span>}</td>
                            <td><ZadovoljstvoBadge zadovoljstvo={t.zadovoljstvo} /></td>
                            <td>
                                <Button variant="outline-success" size="sm" className="me-2" onClick={() => navigate(`/treninzi/${t.id}`)}>
                                    <BsPencil />
                                </Button>
                                <Button variant="danger" size="sm" onClick={() => zatraziBrisanje(t)}>
                                    <BsTrash />
                                </Button>
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </Table>
    )
}

export default function TreningPregled() {
    const navigate = useNavigate()
    const sirina = useBreakpoint()
    const [treninzi, setTreninzi] = useState([])
    const [treningZaBrisanje, setTreningZaBrisanje] = useState(null)

    async function ucitajTreninge() {
        await TreningService.get().then(odgovor => {
            if (!odgovor.success) {
                alert('Nije implementiran servis')
                return
            }
            setTreninzi(odgovor.data)
        })
    }

    useEffect(() => {
        ucitajTreninge()
    }, [])

    function zatraziBrisanje(trening) {
        setTreningZaBrisanje(trening)
    }

    function zatvoriPotvrdu() {
        setTreningZaBrisanje(null)
    }

    async function potvrdiBrisanje() {
        if (!treningZaBrisanje) return

        await TreningService.obrisi(treningZaBrisanje.id)
        setTreningZaBrisanje(null)
        ucitajTreninge()
    }

    return (
        <>
            <Link to={RouteNames.TRENINZI_NOVO} className="btn btn-success w-100 mb-3">
                + Dodaj novi trening
            </Link>

            {['xs', 'sm', 'md'].includes(sirina) ? (
                <TreningGrid treninzi={treninzi} navigate={navigate} zatraziBrisanje={zatraziBrisanje} />
            ) : (
                <TreningTablica treninzi={treninzi} navigate={navigate} zatraziBrisanje={zatraziBrisanje} />
            )}

            <Modal show={Boolean(treningZaBrisanje)} onHide={zatvoriPotvrdu} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Potvrda brisanja</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Jeste li sigurni da zelite obrisati ovaj trening?
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="outline-secondary" onClick={zatvoriPotvrdu}>
                        Odustani
                    </Button>
                    <Button variant="danger" onClick={potvrdiBrisanje}>
                        <BsTrash /> Obrisi
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}
