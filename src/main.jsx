import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarDays, ChevronRight, Clock3, Instagram, MapPin, Menu, Phone, Scissors, Star, X } from 'lucide-react';
import './style.css';
import './overrides.css';

const bookingUrl = 'https://buk.pt/kustodio-barber';
const services = [
  ['Corte clássico', 'Consultoria, corte e finalização impecável.'],
  ['Barba premium', 'Toalha quente, navalha e tratamento facial.'],
  ['Corte + barba', 'A experiência completa para o seu visual.'],
  ['Pezinho', 'Precisão para manter o corte em dia.'],
];

function BookButton({ className = 'button gold', children = 'Agendar horário' }) {
  return <a className={className} href={bookingUrl} target="_blank" rel="noreferrer">{children} <ChevronRight size={17}/></a>;
}
function App(){
 const [menu,setMenu]=useState(false);
 return <>
  <header><a className="brand" href="#inicio"><span>KB</span> KUSTÓDIO <small>BARBER</small></a><nav className={menu?'open':''}><a href="#sobre" onClick={()=>setMenu(false)}>A casa</a><a href="#servicos" onClick={()=>setMenu(false)}>Serviços</a><a href="#galeria" onClick={()=>setMenu(false)}>Galeria</a><a href="#contacto" onClick={()=>setMenu(false)}>Contacto</a></nav><a className="header-book" href={bookingUrl} target="_blank" rel="noreferrer"><CalendarDays size={17}/> Agendar</a><button className="menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
  <main>
   <section id="inicio" className="hero"><div className="hero-image"/><div className="hero-copy"><p className="eyebrow">KUSTÓDIO BARBER</p><h1>ESTILO QUE<br/><i>FICA.</i></h1><p className="lead">Mais que um corte. Um ritual para quem entende que presença é detalhe.</p><div className="actions"><BookButton/><a className="button ghost" href="#servicos">Conhecer serviços</a></div></div><div className="hero-info"><span><Clock3/> HORÁRIOS DISPONÍVEIS NO BUK</span><span><CalendarDays/> RESERVE ONLINE</span></div></section>
   <section id="sobre" className="about"><div><p className="eyebrow">A NOSSA CASA</p><h2>PRECISÃO É<br/>A NOSSA <i>ASSINATURA.</i></h2></div><div className="about-text"><p>Na Kustódio Barber, tradição encontra atitude. Cada atendimento é pensado para que você saia daqui com a confiança que o seu melhor visual merece.</p><a href={bookingUrl} target="_blank" rel="noreferrer">Ver disponibilidade <ChevronRight size={17}/></a></div><div className="numbers"><div><b>100%</b><span>atenção aos detalhes</span></div><div><b>4.9</b><span>avaliação dos clientes</span></div><div><b>BUK</b><span>agendamento online</span></div></div></section>
   <section id="servicos" className="services"><p className="eyebrow">NOSSO TRABALHO</p><div className="section-heading"><h2>ESCOLHA SEU<br/><i>RITUAL.</i></h2><p>Do clássico ao contemporâneo. Aqui, técnica e cuidado caminham juntos.</p></div><div className="service-grid">{services.map(([name,desc],i)=><article className="service" key={name}><span className="service-no">0{i+1}</span><Scissors/><h3>{name}</h3><p>{desc}</p><a href={bookingUrl} target="_blank" rel="noreferrer">Agendar <ChevronRight size={18}/></a></article>)}</div></section>
   <section id="galeria" className="gallery"><div className="gallery-head"><div><p className="eyebrow">NO NOSSO OLHAR</p><h2>DO SEU <i>JEITO.</i></h2></div><a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={18}/> Instagram</a></div><div className="gallery-grid"><div className="photo p1"/><div className="photo p2"/><div className="photo p3"/><div className="photo p4"/></div></section>
   <section className="testimonial"><Star fill="currentColor"/><blockquote>“Ambiente impecável, atendimento preciso e um corte que continua bom mesmo depois de semanas.”</blockquote><p>CLIENTE KUSTÓDIO BARBER</p></section>
   <section id="contacto" className="contact"><div><p className="eyebrow">MARQUE A SUA VISITA</p><h2>SUA PRÓXIMA<br/>MELHOR <i>VERSÃO.</i></h2><BookButton children="Agendar agora"/></div><div className="contact-details"><p><CalendarDays/> Agendamento online<br/><span>Escolha o melhor horário pelo Buk</span></p><p><Phone/> Contacto a confirmar<br/><span>WhatsApp e ligações</span></p><p><Clock3/> Horários no Buk<br/><span>Consulte a disponibilidade atual</span></p></div></section>
  </main>
  <footer><a className="brand" href="#inicio"><span>KB</span> KUSTÓDIO <small>BARBER</small></a><p>© 2026 Kustódio Barber. Todos os direitos reservados.</p><a className="admin-link" href={bookingUrl} target="_blank" rel="noreferrer"><CalendarDays size={15}/> Agendar no Buk</a></footer>
 </>
}
createRoot(document.getElementById('root')).render(<App/>);
