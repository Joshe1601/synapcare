export default function ComingSoon({ module, num, desc }) {
  return (
    <div>
      <div className="tag-row">
        <span className="tag accent">Módulo {num}</span>
        <span className="tag lavender">En desarrollo</span>
      </div>
      <div className="coming-soon" style={{marginTop: 60}}>
        <div className="hatch" style={{width: 80, height: 80, fontSize: 28, fontFamily: 'var(--display)'}}>{num}</div>
        <h2>{module}</h2>
        <p>{desc}</p>
        <span className="tag" style={{marginTop: 8}}>Disponible en el siguiente sprint</span>
      </div>
    </div>
  );
}
