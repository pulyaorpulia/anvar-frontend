const TEXT = ["G'oyadan natijagacha", "Aniq va chiroyli", "Yodda qoladigan dizayn"];

export default function Marquee() {
  const group = (key) => (
    <div className="marquee__group" key={key} aria-hidden={key === 2}>
      {TEXT.map((t, i) => (
        <span key={i}>{t} •</span>
      ))}
      {TEXT.map((t, i) => (
        <span key={`b${i}`}>{t} •</span>
      ))}
    </div>
  );

  return (
    <div className="marquee">
      <div className="marquee__track">
        {group(1)}
        {group(2)}
      </div>
    </div>
  );
}