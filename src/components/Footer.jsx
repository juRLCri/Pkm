const Footer = () => (
    <footer style={{
        background: 'linear-gradient(90deg, #1a0533 0%, #0d1b4b 50%, #0a2a1a 100%)',
        borderTop: '2px solid',
        borderImage: 'linear-gradient(90deg, #ffd700, #c0a0ff, #7fffd4) 1',
    }}>
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
            <span style={{
                background: 'linear-gradient(90deg, #ffd700, #c0a0ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 800, fontSize: '0.95rem', letterSpacing: '0.1em'
            }}>✦ PokéDex TCG ✦</span>
            <p style={{color:'#666688', fontSize:'0.75rem', letterSpacing:'0.1em'}}>
                &copy; 2026 COLLECTOR'S EDITION — TODOS LOS DERECHOS RESERVADOS
            </p>
        </div>
    </footer>
);

export default Footer;
