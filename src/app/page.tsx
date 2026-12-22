import { profile, publications, research, previously, awards } from "@/content";

function Authors({ text }: { text: string }) {
  const me = text.startsWith("Lawrence Onyango") ? "Lawrence Onyango" : "L. Onyango";
  const [before, after] = text.split(me);
  return <>{before}<span className="me">{me}</span>{after}</>;
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <img src={profile.photo} alt={profile.name} />
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="role">{profile.affiliation}</p>
          <nav className="links">{profile.links.map(l => <a key={l.label} href={l.href}>{l.label}</a>)}</nav>
        </div>
      </section>

      <section>{profile.bio.map((p, i) => <p key={i}>{p}</p>)}</section>

      <h2>Publications</h2>
      {publications.map(p => (
        <div className="pub" key={p.title}>
          {p.image && <img className="thumb" src={p.image} alt="" />}
          <div>
            <div className="pub-title">{p.title}</div>
            <div><Authors text={p.authors} /></div>
            <div className="venue">{p.venue}, {p.year}</div>
            {p.blurb && <div className="muted">{p.blurb}</div>}
            <div>{p.links.length ? p.links.map(l => <a className="pill" key={l.label} href={l.href}>[{l.label}]</a>) : <span className="pill muted">Paper and code coming soon</span>}</div>
          </div>
        </div>
      ))}

      <h2>Current Research</h2>
      {research.map(r => (
        <p key={r.title}><span className="pub-title">{r.title}.</span> <span className="muted">{r.blurb}</span></p>
      ))}

      <h2>Awards</h2>
      {awards.map(a => (
        <div className="row" key={a.what}><span>{a.what}</span><span className="muted">{a.when}</span></div>
      ))}

      <h2>Previously</h2>
      {previously.map(p => (
        <div className="row" key={p.what}><span>{p.what}</span><span className="muted">{p.when}</span></div>
      ))}

      <footer>Last updated {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}.</footer>
    </main>
  );
}
