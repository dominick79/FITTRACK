export default function Home() {
    return (
        <section className="hero-panel">
            <div className="hero-content">
                <span className="hero-kicker">Dnevnik treninga</span>
                <h1 className="hero-title">FitTrack</h1>
                <p className="hero-copy">
                    Intro stranica za pracenje treninga, intenziteta, zapazanja i osjecaja nakon odradenog plana.
                </p>
            </div>

            <div className="hero-image-wrap">
                <img className="hero-image" src="/fittrack.png" alt="FitTrack naslovna slika" />
            </div>
        </section>
    )
}
