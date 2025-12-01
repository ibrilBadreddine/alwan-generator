import { TOKENS } from "@/utils/consts";

export default function Colors() {
  return (
    <section className="colors-area">
      <div className="categories">
        {TOKENS.map((c) => (
          <div key={c.id} className="category">
            <h3 className="label">{c.label}</h3>
            <ul className="scheme">
              {c.scheme.map((s) => (
                <li
                  key={s.id}
                  className="item"
                  style={{
                    color: `var(--color-${s.text})`,
                    backgroundColor: `var(--color-${s.id})`,
                  }}>
                  <span className="name">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
