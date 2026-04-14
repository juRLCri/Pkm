import { useNavigate } from 'react-router';

const PokemonCard = ({ data }) => {
  const redirectTo = useNavigate();

  const getStat = (statName) =>
    data?.stats?.find((item) => item?.stat?.name === statName)?.base_stat ?? 0;

  const hp  = getStat('hp');
  const atk = getStat('attack');
  const def = getStat('defense');

  const types = data?.types?.map((item) => item?.type?.name).filter(Boolean) ?? [];
  const primaryType = data?.types?.find((item) => item?.slot === 1)?.type?.name ?? types[0];

  const typeGradients = {
    normal:   ['#a8a878','#c8c8a8'], fire:     ['#f08030','#ff6600'],
    water:    ['#6890f0','#3060c0'], electric: ['#f8d030','#e0a000'],
    grass:    ['#78c850','#4a9020'], ice:      ['#98d8d8','#60b8b8'],
    fighting: ['#c03028','#800000'], poison:  ['#a040a0','#600060'],
    ground:   ['#e0c068','#b89828'], flying:  ['#a890f0','#7060d0'],
    psychic:  ['#f85888','#c02060'], bug:     ['#a8b820','#6a7810'],
    rock:     ['#b8a038','#887020'], ghost:   ['#705898','#402060'],
    dragon:   ['#7038f8','#4008c0'], dark:    ['#705848','#3c2c18'],
    steel:    ['#b8b8d0','#808098'], fairy:   ['#ee99ac','#cc6680'],
  };

  const [c1, c2] = typeGradients[primaryType] ?? ['#78c850','#4a9020'];

  const typeTextColor = {
    normal:'#fff', fire:'#fff', water:'#fff', electric:'#333',
    grass:'#fff', ice:'#333', fighting:'#fff', poison:'#fff',
    ground:'#333', flying:'#fff', psychic:'#fff', bug:'#fff',
    rock:'#fff', ghost:'#fff', dragon:'#fff', dark:'#fff',
    steel:'#333', fairy:'#fff',
  };

  const formatText = (value) =>
    value?.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  const imageUrl =
    data?.sprites?.other?.['official-artwork']?.front_default ||
    data?.sprites?.front_default ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data?.id}.png`;

  return (
    <div
      className="card-holo cursor-pointer select-none"
      style={{
        width: 160,
        borderRadius: 12,
        overflow: 'hidden',
        border: '2px solid',
        borderColor: c1,
        boxShadow: `0 4px 24px ${c1}44, 0 1px 0 #ffffff22 inset`,
        background: `linear-gradient(160deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)`,
        transition: 'transform 0.2s, box-shadow 0.2s',
        position: 'relative',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px) scale(1.03)';
        e.currentTarget.style.boxShadow = `0 12px 40px ${c1}88, 0 1px 0 #ffffff33 inset`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = `0 4px 24px ${c1}44, 0 1px 0 #ffffff22 inset`;
      }}
      onClick={() => redirectTo(`/pokemon/${data?.id}`)}
    >
      {/* Card top stripe */}
      <div style={{
        background: `linear-gradient(90deg, ${c1}, ${c2})`,
        padding: '4px 8px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{fontSize:'0.6rem', fontWeight:800, color:'#000000aa', letterSpacing:'0.1em'}}>
          #{String(data?.id ?? 0).padStart(3,'0')}
        </span>
        <span style={{fontSize:'0.6rem', fontWeight:700, color:'#000000aa'}}>
          HP {hp}
        </span>
      </div>

      {/* Image area */}
      <div style={{
        background: `radial-gradient(ellipse at center, ${c1}22 0%, transparent 70%)`,
        padding: '12px 8px 8px',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        minHeight: 110,
      }}>
        <img
          src={imageUrl}
          alt={data?.name || 'pokemon'}
          style={{
            width: 90, height: 90, objectFit: 'contain',
            filter: `drop-shadow(0 4px 12px ${c1}99)`,
          }}
        />
      </div>

      {/* Name */}
      <div style={{
        padding: '6px 8px 4px',
        borderTop: `1px solid ${c1}44`,
        borderBottom: `1px solid ${c1}44`,
        background: '#ffffff08',
        textAlign: 'center',
      }}>
        <h2 style={{
          background: `linear-gradient(90deg, ${c1}, ${c2})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.05em',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {formatText(data?.name) || '-'}
        </h2>
      </div>

      {/* Types */}
      <div style={{padding:'6px 8px', display:'flex', gap:4, justifyContent:'center', flexWrap:'wrap'}}>
        {types.map((typeName) => {
          const [tc1, tc2] = typeGradients[typeName] ?? ['#78c850','#4a9020'];
          return (
            <span key={typeName} style={{
              background: `linear-gradient(90deg, ${tc1}, ${tc2})`,
              color: typeTextColor[typeName] ?? '#fff',
              fontSize: '0.6rem', fontWeight: 700,
              padding: '2px 8px', borderRadius: 99,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              boxShadow: `0 1px 4px ${tc1}66`,
            }}>
              {formatText(typeName)}
            </span>
          );
        })}
      </div>

      {/* Stats row */}
      <div style={{
        display: 'flex', justifyContent: 'space-around',
        padding: '6px 8px 10px',
        borderTop: `1px solid ${c1}22`,
      }}>
        {[['ATK', atk, c1], ['DEF', def, c2]].map(([label, val, color]) => (
          <div key={label} style={{textAlign:'center'}}>
            <div style={{fontSize:'0.55rem', color:'#ffffff55', letterSpacing:'0.1em'}}>{label}</div>
            <div style={{fontSize:'0.85rem', fontWeight:800, color}}>{val}</div>
          </div>
        ))}
      </div>

      {/* Bottom holographic sheen line */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0, height:2,
        background:`linear-gradient(90deg, transparent, ${c1}, ${c2}, transparent)`,
        opacity: 0.6,
      }} />
    </div>
  );
};

export default PokemonCard;
