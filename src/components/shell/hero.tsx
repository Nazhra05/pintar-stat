export function Hero({ fullName, opdName }: { fullName: string; opdName: string }) {
  return (
    <div className="hero wrap">
      <h1>Halo, {fullName}!</h1>
      <p className="lead">{opdName}</p>
    </div>
  );
}
