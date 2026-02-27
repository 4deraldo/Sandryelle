import './card.css';
import avatar from '../assets/perfil-pqn.png';

export default function Card() {
  return (
    <div className='card'>
      <div className='avatar-wrap'>
        <img src={avatar} alt='Sandryelle dos Santos' />
      </div>

      <div className='info'>
        <h1>Sandryelle dos Santos</h1>
        <h2>Fisioterapeuta</h2>
        <span className='crefito'>CREFITO 2 | 396226-F</span>
        <p className='desc'>Atendimento em consultório e domiciliar</p>
        <p className='location'>📍 Maricá e Niterói</p>
        <a
          className='btn'
          href='https://wa.me/message/E2OXE4XQN6ODO1'
          target='_blank'
          rel='noreferrer'
        >
          <span>MARQUE SUA CONSULTA</span>
          <i className={`bi bi-chevron-double-right arrow`}></i>
        </a>
      </div>
    </div>
  );
}
