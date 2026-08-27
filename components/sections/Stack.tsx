import { stack } from "@/lib/data";
export default function Stack() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">04 / ENGINEERING STACK</div>
        <div className="stack" style={{ marginTop: 45 }}>
          {stack.map(([name, items]) => (
            <div className="stack-row" key={name as string}>
              <h3>{name}</h3>
              <div className="stack-items">
                {(items as string[]).map((x) => (
                  <span className="stack-item" key={x}>
                    {x}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
