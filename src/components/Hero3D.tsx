export default function Hero3D() {
  return (
    <div className="scene hidden select-none sm:block" aria-hidden="true">
      <div className="pyramid relative mx-auto h-[156px] w-[180px]">
        <div className="tri" style={{ transform: "rotateY(0deg) translateZ(52px) rotateX(24deg)" }} />
        <div className="tri" style={{ transform: "rotateY(90deg) translateZ(52px) rotateX(24deg)" }} />
        <div className="tri" style={{ transform: "rotateY(180deg) translateZ(52px) rotateX(24deg)" }} />
        <div className="tri" style={{ transform: "rotateY(270deg) translateZ(52px) rotateX(24deg)" }} />
      </div>
    </div>
  );
}
