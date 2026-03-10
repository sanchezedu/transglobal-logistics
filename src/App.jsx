import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState('nacional')
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  useEffect(() => {
    gsap.fromTo('.gsap-hero', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out' })
    gsap.utils.toArray('.stat-number').forEach(stat => {
      const target = parseInt(stat.dataset.target)
      gsap.fromTo(stat, { textContent: 0 }, { textContent: target, duration: 2, ease: 'power2.out', snap: { textContent: 1 }, scrollTrigger: { trigger: stat, start: 'top 85%' } })
    })
    gsap.utils.toArray('.gsap-scroll').forEach(el => {
      gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 85%' }, y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' })
    })
  }, [])

  const services = [
    { icon: 'fa-truck', title: 'Transporte de Carga', desc: 'Carga nacional e internacional con seguimiento en tiempo real.' },
    { icon: 'fa-home', title: 'Mudanzas', desc: 'Servicio completo de mudanzas residenciales y empresariales.' },
    { icon: 'fa-bus', title: 'Turismo', desc: 'Transporte tur&iacute;stico con gu&iacute;as especializados.' },
    { icon: 'fa-warehouse', title: 'Almacenamiento', desc: 'Bodegas seguras con inventario digital.' },
    { icon: 'fa-shipping-fast', title: 'Log&iacute;stica Integral', desc: 'Soluciones log&iacute;sticas end-to-end.' },
    { icon: 'fa-plane', title: 'Carga A&eacute;rea', desc: 'Env&iacute;os r&aacute;pidos internacionales.' },
  ]
  
  const fleet = [
    { title: 'Camiones de Carga', count: 50, icon: '🚛', desc: 'Capacidad de 20 a 40 toneladas' },
    { title: 'Furgonetas', count: 120, icon: '🚐', desc: 'Entrega &uacute;ltima milla' },
    { title: 'Camionetas', count: 80, icon: '🛻', desc: 'Carga ligera y media' },
    { title: 'Gr&uacute;as', count: 25, icon: '🏗️', desc: 'Carga y descarga pesada' },
  ]
  
  const process = [
    { step: 1, title: 'Solicitud', desc: 'Env&iacute;a tu requerimiento' },
    { step: 2, title: 'Cotizaci&oacute;n', desc: 'Obtenes tu presupuesto' },
    { step: 3, title: 'Recolecci&oacute;n', desc: 'Recogemos tu carga' },
    { step: 4, title: 'Entrega', desc: 'Entregamos en destino' },
  ]
  
  const stats = [
    { n: 15000, l: 'Env&iacute;os Mensuales' },
    { n: 98, l: '% Entregas a Tiempo' },
    { n: 25, l: 'A&ntilde;os Experiencia' },
    { n: 500, l: 'Clientes Felices' },
  ]

  return (
    <div className="min-h-screen bg-[#0a1628] text-white overflow-x-hidden">
      {/* Floating WhatsApp */}
      <a href="https://wa.me/593999999999" className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-green-500 to-teal-600 w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl shadow-lg hover:scale-110 transition-transform">
        <i className="fab fa-whatsapp"></i>
      </a>

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-[#0a1628]/98 py-3 shadow-lg' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#ffc107] flex items-center justify-center rounded-lg">
              <span className="text-[#0a1628] font-bold text-2xl font-['Space_Grotesk']">T</span>
            </div>
            <div>
              <span className="text-xl font-bold font-['Space_Grotesk']">TransGlobal</span>
              <p className="text-xs text-[#ffc107] tracking-wider">LOG&Iacute;STICA PREMIUM</p>
            </div>
          </a>
          <nav className="hidden md:flex gap-8 items-center">
            <a href="#servicios" className="text-white/80 hover:text-[#ffc107] transition-colors">Servicios</a>
            <a href="#flota" className="text-white/80 hover:text-[#ffc107] transition-colors">Flota</a>
            <a href="#proceso" className="text-white/80 hover:text-[#ffc107] transition-colors">Proceso</a>
            <a href="#contacto" className="bg-gradient-to-r from-[#ffc107] to-[#ff6b35] text-[#0a1628] px-6 py-3 rounded-lg font-semibold hover:-translate-y-1 hover:shadow-xl transition-all">Cotizar</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="min-h-screen flex items-center pt-20 relative" style={{ background: 'linear-gradient(135deg, rgba(10,22,40,0.95) 0%, rgba(13,13,13,0.9) 100%), url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920) center/cover' }}>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="gsap-hero inline-flex items-center gap-2 bg-[#ffc107]/15 border border-[#ffc107]/30 px-4 py-2 rounded-full text-[#ffc107] text-xs uppercase tracking-widest mb-6">
            <i className="fas fa-truck"></i> Log&iacute;stica de Vanguardia
          </div>
          <h1 className="gsap-hero text-5xl md:text-7xl font-bold mb-6 leading-tight font-['Space_Grotesk']">
            Tu carga en<br/>
            <span className="text-[#ffc107]">manos seguras</span>
          </h1>
          <p className="gsap-hero text-lg text-white/70 mb-8 max-w-xl">
            M&aacute;s de 25 a&ntilde;os transportando carga con seguridad, puntualidad y tecnolog&iacute;a de punta.
          </p>
          <div className="gsap-hero flex gap-4 flex-wrap mb-12">
            <a href="#contacto" className="bg-gradient-to-r from-[#ffc107] to-[#ff6b35] text-[#0a1628] px-8 py-4 rounded-lg font-semibold hover:-translate-y-1 hover:shadow-xl transition-all">Solicitar Cotizaci&oacute;n</a>
            <a href="#servicios" className="border border-white/30 text-white px-8 py-4 rounded-lg font-semibold hover:border-[#ffc107] hover:text-[#ffc107] transition-all">Ver Servicios</a>
          </div>
          <div className="gsap-hero flex gap-12 pt-8 border-t border-white/10">
            <div><div className="text-4xl font-bold text-[#ffc107]">25+</div><div className="text-xs text-white/50 uppercase tracking-wider">A&ntilde;os</div></div>
            <div><div className="text-4xl font-bold text-[#ffc107]">15K</div><div className="text-xs text-white/50 uppercase tracking-wider">Env&iacute;os/Mes</div></div>
            <div><div className="text-4xl font-bold text-[#ffc107]">98%</div><div className="text-xs text-white/50 uppercase tracking-wider">Puntualidad</div></div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="gsap-scroll text-center p-8 bg-white/5 border border-white/5 rounded-2xl hover:border-[#ffc107]/30 hover:bg-[#ffc107]/5 transition-all">
                <div className="stat-number text-5xl font-bold text-[#ffc107]" data-target={s.n}>0</div>
                <div className="text-sm text-white/50 uppercase tracking-wider mt-3">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="py-24 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#ffc107] uppercase tracking-widest text-sm">Servicios</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 font-['Space_Grotesk']">Soluciones Log&iacute;sticas</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={i} className="gsap-scroll group bg-white/5 border border-white/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-[#ffc107]/50 hover:bg-white/10 transition-all">
                <div className="w-14 h-14 bg-[#ffc107]/15 rounded-xl flex items-center justify-center text-[#ffc107] text-2xl mb-5">
                  <i className={`fas ${s.icon}`}></i>
                </div>
                <h3 className="text-xl font-bold mb-3 font-['Space_Grotesk']">{s.title}</h3>
                <p className="text-white/60 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="flota" className="py-24 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#ffc107] uppercase tracking-widest text-sm">Nuestra Flota</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 font-['Space_Grotesk']">M&aacute;s de 275 Veh&iacute;culos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fleet.map((f, i) => (
              <div key={i} className="gsap-scroll group bg-white/5 border border-white/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-[#ffc107]/50 transition-all text-center">
                <div className="text-5xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-bold mb-2 font-['Space_Grotesk']">{f.title}</h3>
                <div className="text-4xl font-bold text-[#ffc107] mb-2">{f.count}+</div>
                <p className="text-white/50 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="proceso" className="py-24 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#ffc107] uppercase tracking-widest text-sm">C&oacute;mo Trabajamos</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 font-['Space_Grotesk']">Proceso Simple</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <div key={i} className="gsap-scroll relative text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-[#ffc107] to-[#ff6b35] rounded-full flex items-center justify-center text-[#0a1628] text-3xl font-bold mx-auto mb-4 relative z-10">
                  {p.step}
                </div>
                {i < process.length - 1 && <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-1 bg-white/10"></div>}
                <h3 className="text-lg font-bold mb-2 font-['Space_Grotesk']">{p.title}</h3>
                <p className="text-white/50 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#ffc107] to-[#ff6b35] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0a1628]">&iquest;Necesitas cotizar tu transporte?</h2>
          <p className="text-[#0a1628]/70 mb-8 text-lg">Cont&aacute;ctanos hoy y obt&eacute;n una cotizaci&oacute;n en menos de 24 horas.</p>
          <a href="#contacto" className="inline-block bg-[#0a1628] text-white px-10 py-4 rounded-lg font-semibold text-lg hover:-translate-y-1 hover:shadow-xl transition-all">Obtener Cotizaci&oacute;n</a>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-24 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <span className="text-[#ffc107] uppercase tracking-widest text-sm">Contacto</span>
              <h2 className="text-4xl font-bold mt-4 mb-6 font-['Space_Grotesk']">Hablemos</h2>
              <p className="text-white/60 mb-8">Estamos disponibles 24/7 para tus necesidades log&iacute;sticas.</p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#ffc107]/15 rounded-xl flex items-center justify-center text-[#ffc107] text-xl"><i className="fas fa-map-marker-alt"></i></div>
                  <div><div className="font-medium">Direcci&oacute;n</div><div className="text-white/60 text-sm">Av. Principal 123, Quito, Ecuador</div></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#ffc107]/15 rounded-xl flex items-center justify-center text-[#ffc107] text-xl"><i className="fas fa-phone"></i></div>
                  <div><div className="font-medium">Tel&eacute;fono</div><div className="text-white/60 text-sm">+593 99 999 9999</div></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#ffc107]/15 rounded-xl flex items-center justify-center text-[#ffc107] text-xl"><i className="fas fa-envelope"></i></div>
                  <div><div className="font-medium">Email</div><div className="text-white/60 text-sm">info@transglobal.com</div></div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert('Gracias por contactarnos!'); }}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><label className="block text-sm text-white/60 mb-2">Nombre</label><input type="text" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#ffc107] focus:outline-none" placeholder="Tu nombre" /></div>
                  <div><label className="block text-sm text-white/60 mb-2">Tel&eacute;fono</label><input type="tel" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#ffc107] focus:outline-none" placeholder="Tu tel&eacute;fono" /></div>
                </div>
                <div><label className="block text-sm text-white/60 mb-2">Tipo de Servicio</label><select className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#ffc107] focus:outline-none"><option>Carga Nacional</option><option>Carga Internacional</option><option>Mudanza</option><option>Turismo</option></select></div>
                <div><label className="block text-sm text-white/60 mb-2">Mensaje</label><textarea className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#ffc107] focus:outline-none h-32" placeholder="Detalles de tu env&iacute;o"></textarea></div>
                <button type="submit" className="w-full bg-gradient-to-r from-[#ffc107] to-[#ff6b35] text-[#0a1628] py-4 rounded-lg font-semibold hover:-translate-y-1 hover:shadow-xl transition-all">Solicitar Cotizaci&oacute;n</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#050810] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <a href="#" className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#ffc107] flex items-center justify-center rounded-lg">
                  <span className="text-[#0a1628] font-bold text-2xl font-['Space_Grotesk']">T</span>
                </div>
                <span className="text-xl font-bold font-['Space_Grotesk']">TransGlobal</span>
              </a>
              <p className="text-white/50 text-sm mb-6">L&iacute;deres en log&iacute;stica y transporte.</p>
            </div>
            <div><h4 className="font-bold mb-4">Enlaces</h4><ul className="space-y-3 text-white/50 text-sm">{['Servicios', 'Flota', 'Proceso', 'Contacto'].map(l => <li key={l}><a href="#" className="hover:text-[#ffc107] transition-colors">{l}</a></li>)}</ul></div>
            <div><h4 className="font-bold mb-4">Servicios</h4><ul className="space-y-3 text-white/50 text-sm">{['Carga', 'Mudanzas', 'Turismo', 'Almacenamiento'].map(l => <li key={l}><a href="#" className="hover:text-[#ffc107] transition-colors">{l}</a></li>)}</ul></div>
            <div><h4 className="font-bold mb-4">Legal</h4><ul className="space-y-3 text-white/50 text-sm">{['T&eacute;rminos', 'Privacidad'].map(l => <li key={l}><a href="#" className="hover:text-[#ffc107] transition-colors">{l}</a></li>)}</ul></div>
          </div>
          <div className="border-t border-white/5 mt-12 pt-8 text-center text-white/40 text-sm">
            &copy; 2026 TransGlobal. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
