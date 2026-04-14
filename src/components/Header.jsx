import { useState } from 'react';
import { useNavigate } from 'react-router';

const NAV_LINKS = [
    { label: 'Catálogo', path: "/" },
    { label: 'Mi Colección', path: "/collection" },
    { label: 'Acerca de Nosotros', path: "/about" },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const redirectTo = useNavigate();

    return (
        <header style={{
            background: 'linear-gradient(90deg, #1a0533 0%, #0d1b4b 50%, #0a2a1a 100%)',
            borderBottom: '2px solid',
            borderImage: 'linear-gradient(90deg, #ffd700, #c0a0ff, #7fffd4) 1',
        }}>
            <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => redirectTo('/')}>
                    <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #ffd700, #ff6b35)',
                        boxShadow: '0 0 12px #ffd70088',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 18
                    }}>⚡</div>
                    <div>
                        <h1 style={{
                            background: 'linear-gradient(90deg, #ffd700, #c0a0ff, #7fffd4)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontSize: '1.3rem', fontWeight: 900, letterSpacing: '0.05em'
                        }}>PokéDex TCG</h1>
                        <div style={{fontSize:'0.6rem', color:'#8888aa', letterSpacing:'0.2em'}}>COLLECTOR'S EDITION v202601</div>
                    </div>
                </div>

                <nav className="hidden md:block">
                    <ul className="flex items-center gap-1">
                        {NAV_LINKS.map(({ label, path }) => (
                            <li key={label}>
                                <button
                                    onClick={() => redirectTo(path)}
                                    className="px-4 py-2 text-sm font-semibold cursor-pointer transition-all duration-200"
                                    style={{color:'#c0a0ff', letterSpacing:'0.05em'}}
                                    onMouseEnter={e => e.currentTarget.style.color = '#ffd700'}
                                    onMouseLeave={e => e.currentTarget.style.color = '#c0a0ff'}
                                >
                                    {label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                <button
                    className="md:hidden text-yellow-300 font-bold text-xl"
                    onClick={() => setMenuOpen(p => !p)}
                >{menuOpen ? '✕' : '☰'}</button>
            </div>

            <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-60' : 'max-h-0'}`}>
                <nav style={{background:'#0d0d22', borderTop:'1px solid #333366'}} className="px-4 pb-3">
                    <ul className="flex flex-col gap-1 pt-2">
                        {NAV_LINKS.map(({ label, path }) => (
                            <li key={label}>
                                <button
                                    className="w-full text-left px-4 py-2 text-sm font-semibold cursor-pointer"
                                    style={{color:'#c0a0ff'}}
                                    onClick={() => redirectTo(path)}
                                >{label}</button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
