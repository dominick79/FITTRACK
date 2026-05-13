import { Button, Col, Form, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { BsHandThumbsDown, BsHandThumbsUp } from 'react-icons/bs'
import { RouteNames } from '../../constants'

const TRENING_VRSTE = [
    { value: 'upper body', label: 'Upper body' },
    { value: 'lower body', label: 'Lower body' },
    { value: 'cardio', label: 'Cardio' },
    { value: 'other', label: 'Other' },
]

const INTENZITETI = [
    { value: 'high', label: 'High' },
    { value: 'low', label: 'Low' },
]

export default function TreningForma({ naslov, treningZapis, submitTekst, onSubmit }) {
    const danas = new Date().toISOString().slice(0, 10)

    return (
        <>
            <h3 className="mb-4">{naslov}</h3>
            <Form onSubmit={onSubmit}>
                <Form.Group controlId="datum" className="mb-3">
                    <Form.Label>Datum</Form.Label>
                    <Form.Control
                        type="date"
                        name="datum"
                        defaultValue={treningZapis?.datum || danas}
                        required
                    />
                </Form.Group>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="trening">
                            <Form.Label>Trening</Form.Label>
                            <Form.Select name="trening" defaultValue={treningZapis?.trening || ''} required>
                                <option value="">Odaberi trening</option>
                                {TRENING_VRSTE.map(t => (
                                    <option key={t.value} value={t.value}>{t.label}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="intenzitet">
                            <Form.Label>Intenzitet</Form.Label>
                            <Form.Select name="intenzitet" defaultValue={treningZapis?.intenzitet || ''} required>
                                <option value="">Odaberi intenzitet</option>
                                {INTENZITETI.map(i => (
                                    <option key={i.value} value={i.value}>{i.label}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group controlId="zapazanja" className="mb-3">
                    <Form.Label>Zapažanja</Form.Label>
                    <Form.Control
                        as="textarea"
                        name="zapazanja"
                        rows={4}
                        defaultValue={treningZapis?.zapazanja || ''}
                        placeholder="Npr. energija, bolovi, napredak, težine, puls..."
                    />
                </Form.Group>

                <Form.Group controlId="zadovoljstvo" className="mb-4">
                    <Form.Label>Zadovoljstvo</Form.Label>
                    <div className="zadovoljstvo-odabir">
                        <input
                            className="btn-check"
                            type="radio"
                            name="zadovoljstvo"
                            id="zadovoljstvo-gore"
                            value="gore"
                            defaultChecked={treningZapis?.zadovoljstvo === 'gore'}
                            required
                        />
                        <label className="zadovoljstvo-gumb zadovoljstvo-gore" htmlFor="zadovoljstvo-gore">
                            <BsHandThumbsUp />
                            <span>Prst gore</span>
                        </label>

                        <input
                            className="btn-check"
                            type="radio"
                            name="zadovoljstvo"
                            id="zadovoljstvo-dolje"
                            value="dolje"
                            defaultChecked={treningZapis?.zadovoljstvo === 'dolje'}
                            required
                        />
                        <label className="zadovoljstvo-gumb zadovoljstvo-dolje" htmlFor="zadovoljstvo-dolje">
                            <BsHandThumbsDown />
                            <span>Prst dolje</span>
                        </label>
                    </div>
                </Form.Group>

                <Row>
                    <Col>
                        <Link to={RouteNames.TRENINZI} className="btn btn-outline-secondary">Odustani</Link>
                    </Col>
                    <Col className="desno">
                        <Button type="submit" variant="success">{submitTekst}</Button>
                    </Col>
                </Row>
            </Form>
        </>
    )
}
