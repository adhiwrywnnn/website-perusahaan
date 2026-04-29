'use client'
import './globals.css'

export default function Home() {
  return (
    <main style={{fontFamily: "'Inter', sans-serif", background: '#e8d1a7'}}>

      {/* NAVBAR */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #e8d1a7', padding: '0 32px'
      }}>
        <div style={{maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px'}}>
          <span style={{fontFamily: "'Playfair Display', serif", fontSize: '22px', fontWeight: '800', color: '#722f14', letterSpacing: '2px'}}>
            FEAST ULUWATU
          </span>
          <div style={{display: 'flex', gap: '32px', alignItems: 'center'}}>
            {[
              {label: 'Menu', href: 'https://feastuluwatu.great-site.net', external: true},
              {label: 'About Us', href: '#about'},
              {label: 'Gallery', href: '#gallery'},
              {label: 'Location', href: 'https://www.google.com/maps/place/Feast+Uluwatu/@-8.8187436,115.1131948,17z', external: true},
            ].map(item => (
              <a key={item.label} href={item.href} target={item.external ? '_blank' : undefined}
                style={{color: '#422d1c', textDecoration: 'none', fontWeight: '500', fontSize: '15px', transition: 'color 0.2s'}}
                onMouseEnter={e => e.target.style.color = '#722f14'}
                onMouseLeave={e => e.target.style.color = '#422d1c'}
              >{item.label}</a>
            ))}
            <a href="https://wa.me/6285179909168" target="_blank" style={{
              background: '#722f14', color: 'white', padding: '10px 24px',
              borderRadius: '999px', fontWeight: '600', textDecoration: 'none',
              fontSize: '14px', transition: 'background 0.2s'
            }}
            onMouseEnter={e => e.target.style.background = '#5a2410'}
            onMouseLeave={e => e.target.style.background = '#722f14'}
            >Book a Table</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        height: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', color: 'white', position: 'relative',
        background: `linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)), url('https://www.dropbox.com/scl/fi/tp60zpj0pg1eowooa6w2e/DSC08299.JPG?rlkey=sh7czl927evb4sgbl9i19sz4z&st=r0nakn28&raw=1') center/cover no-repeat`
      }}>
        <div style={{maxWidth: '900px', padding: '0 24px', position: 'relative', zIndex: 1}}>
          <span style={{
            display: 'inline-block', padding: '6px 20px', marginBottom: '24px',
            border: '1px solid #e8d1a7', borderRadius: '999px',
            color: '#e8d1a7', fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: '600'
          }}>Uluwatu, Bali</span>
          <h1 style={{fontFamily: "'Playfair Display', serif", fontSize: 'clamp(48px, 8vw, 88px)', fontWeight: '800', lineHeight: '1.1', marginBottom: '24px'}}>
            Smokehouse, <br/> Pizza & Bar
          </h1>
          <p style={{fontSize: '20px', marginBottom: '40px', color: '#e8d1a7', fontWeight: '300', fontStyle: 'italic'}}>
            Authentic flavors of smoked meat and handcrafted pizza in the heart of Uluwatu.
          </p>
          <div style={{display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap'}}>
            <a href="https://feastuluwatu.great-site.net" target="_blank" style={{
              background: '#722f14', color: 'white', padding: '16px 40px',
              borderRadius: '999px', fontWeight: '700', textDecoration: 'none', fontSize: '15px'
            }}>View Menu</a>
            <a href="https://wa.me/6285179909168" target="_blank" style={{
              background: 'transparent', border: '2px solid white', color: 'white',
              padding: '16px 40px', borderRadius: '999px', fontWeight: '700',
              textDecoration: 'none', fontSize: '15px'
            }}>Reservations</a>
          </div>
        </div>
      </section>

      {/* SIGNATURE EXPERIENCE */}
      <section id="menu" style={{padding: '96px 32px', background: 'white'}}>
        <div style={{maxWidth: '1280px', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontFamily: "'Playfair Display', serif", fontSize: '36px', fontWeight: '800', color: '#422d1c', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px'}}>
              Signature Experience
            </h2>
            <div style={{width: '96px', height: '4px', background: '#722f14', margin: '0 auto', borderRadius: '999px'}}/>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px'}}>
            {[
              {
                img: 'https://www.dropbox.com/scl/fi/f4ww9fpep8alqxtkhws5k/DSC08622.JPG?rlkey=187h2ogq90dkudjoy2k1fz2n7&st=0grdasmi&raw=1',
                title: 'The Smokehouse',
                desc: 'Prime cuts slow-smoked for 14 hours with local coffee wood for a deep, tender flavor that melts in your mouth.'
              },
              {
                img: 'https://www.dropbox.com/scl/fi/icnw8hnkj5orjdhdxdp7f/DSC_4387.jpg?rlkey=ejggx5socpd8plbkbbs2bmu36&st=39vu4gfu&raw=1',
                title: 'Handcrafted Pizza',
                desc: 'Hand-stretched artisan dough baked to perfection, delivering a beautifully crispy crust and loaded with premium toppings.'
              },
              {
                img: 'https://www.dropbox.com/scl/fi/v9h4qmzfde2a6rqo0gj76/DSC08758.JPG?rlkey=8kho721xkhexj9tlq37kz797n&st=j7jqqht3&raw=1',
                title: 'Craft Bar',
                desc: 'A curated collection of signature cocktails, mocktails and local beers to perfectly accompany your tropical evening in Uluwatu.'
              },
            ].map(item => (
              <div key={item.title} className="group" style={{cursor: 'pointer'}}>
                <div style={{overflow: 'hidden', borderRadius: '24px', marginBottom: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.12)'}}>
                  <img src={item.img} alt={item.title} style={{
                    width: '100%', height: '288px', objectFit: 'cover',
                    transition: 'transform 0.5s', display: 'block'
                  }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                  />
                </div>
                <h3 style={{fontFamily: "'Playfair Display', serif", fontSize: '22px', fontWeight: '700', color: '#722f14', marginBottom: '12px'}}>{item.title}</h3>
                <p style={{color: '#84592c', lineHeight: '1.75', fontSize: '15px'}}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{padding: '80px 32px', background: '#e8d1a7'}}>
        <div style={{maxWidth: '900px', margin: '0 auto', textAlign: 'center'}}>
          <h2 style={{fontFamily: "'Playfair Display', serif", fontSize: '28px', fontWeight: '700', fontStyle: 'italic', color: '#422d1c', marginBottom: '32px'}}>
            "Good Meat, Great Pizza, Better Vibes."
          </h2>
          <p style={{fontSize: '17px', color: '#84592c', lineHeight: '2', marginBottom: '48px'}}>
            Located in the vibrant heart of Uluwatu, Feast is a gathering place for food lovers. We believe in the simplicity of quality ingredients and honest, traditional cooking techniques.
          </p>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px'}}>
            {[
              {num: '14h', label: 'Slow Smoking'},
              {num: '24h', label: 'Dough Prep'},
              {num: '20+', label: 'Craft Cocktails'},
              {num: '100%', label: 'Local Vibes'},
            ].map(s => (
              <div key={s.label}>
                <div style={{fontFamily: "'Playfair Display', serif", fontSize: '36px', fontWeight: '700', color: '#722f14'}}>{s.num}</div>
                <div style={{fontSize: '11px', color: '#9e9268', letterSpacing: '2px', textTransform: 'uppercase', marginTop: '8px'}}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{padding: '96px 32px', background: 'white'}}>
        <div style={{maxWidth: '1280px', margin: '0 auto'}}>
          <div style={{textAlign: 'center', marginBottom: '64px'}}>
            <h2 style={{fontFamily: "'Playfair Display', serif", fontSize: '36px', fontWeight: '800', color: '#422d1c', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px'}}>
              Our Gallery
            </h2>
            <div style={{width: '96px', height: '4px', background: '#722f14', margin: '0 auto', borderRadius: '999px'}}/>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px'}}>
            {[
              'https://www.dropbox.com/scl/fi/50nagysbnhcslgfxkdgzt/DSC08678.jpg?rlkey=am6t1myex2abbtftg2brz59iy&st=li9f51dd&raw=1',
              'https://www.dropbox.com/scl/fi/zlo4qjxlpu79uredh6n40/DSC_0783.jpg?rlkey=k9ktarqyaja1d3ekl6m4zld21&st=xb3skvio&raw=1',
              'https://www.dropbox.com/scl/fi/6j31uy3mlin6y31qdmz6y/DSC_4540.jpg?rlkey=c8vf9cibm6jp0azuq9f5a7mhp&st=nzx1ta74&raw=1',
              'https://www.dropbox.com/scl/fi/bvo5d5yt3k4f8lu1l90cw/DSC08750.JPG?rlkey=tfagsv7vmw7mvtoquhq6rfxiv&st=yknxckin&raw=1',
            ].map((src, i) => (
              <img key={i} src={src} alt={`Gallery ${i+1}`} style={{
                width: '100%', height: '256px', objectFit: 'cover',
                borderRadius: '16px', transition: 'opacity 0.3s', cursor: 'pointer'
              }}
              onMouseEnter={e => e.target.style.opacity = '0.75'}
              onMouseLeave={e => e.target.style.opacity = '1'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="location" style={{background: '#e8d1a7', padding: '64px 32px'}}>
        <div style={{maxWidth: '1280px', margin: '0 auto'}}>
          <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '48px', marginBottom: '64px'}}>
            <div>
              <div style={{fontFamily: "'Playfair Display', serif", fontSize: '28px', fontWeight: '800', color: '#722f14', letterSpacing: '3px', marginBottom: '20px'}}>
                FEAST ULUWATU
              </div>
              <a href="https://www.google.com/maps/place/Feast+Uluwatu/@-8.8187436,115.1131948,17z" target="_blank"
                style={{color: '#422d1c', textDecoration: 'none', display: 'block', marginBottom: '24px', lineHeight: '1.8'}}>
                Jl. Labuansait, Uluwatu,<br/>South Kuta, Bali 80361
              </a>
              <div style={{display: 'flex', gap: '24px'}}>
                {[
                  {label: 'Instagram', href: 'https://www.instagram.com/feastuluwatu/'},
                  {label: 'TikTok', href: 'https://www.tiktok.com/@feastuluwatu'},
                  {label: 'WhatsApp', href: 'https://wa.me/6285179909168'},
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank"
                    style={{color: '#422d1c', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s'}}
                    onMouseEnter={e => e.target.style.color = '#722f14'}
                    onMouseLeave={e => e.target.style.color = '#422d1c'}
                  >{s.label}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{fontWeight: '700', textTransform: 'uppercase', color: '#722f14', fontSize: '13px', letterSpacing: '2px', marginBottom: '20px'}}>Opening Hours</h4>
              <p style={{color: '#422d1c'}}>Everyday: 11:00 AM – 10:00 PM</p>
            </div>
            <div>
              <h4 style={{fontWeight: '700', textTransform: 'uppercase', color: '#722f14', fontSize: '13px', letterSpacing: '2px', marginBottom: '20px'}}>Reservations</h4>
              <p style={{fontWeight: '700', fontSize: '17px', color: '#422d1c'}}>+62 851-7990-9168</p>
            </div>
          </div>
          <div style={{borderTop: '1px solid #84592c', paddingTop: '32px', textAlign: 'center', color: '#422d1c', fontSize: '13px'}}>
            © 2026 Feast Uluwatu. Created with Passion in Bali.
          </div>
        </div>
      </footer>

    </main>
  )
}