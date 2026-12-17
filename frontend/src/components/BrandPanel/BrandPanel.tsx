import { Layers, ShieldCheck } from 'lucide-react'
import './BrandPanel.css'

export function BrandPanel() {
  return (
    <aside className="brand">
      <header className="brand__logo">
        <span className="brand__logo-icon">
          <Layers size={20} />
        </span>
        <span className="brand__logo-text">
          nexo<span className="brand__logo-dot">.</span>
        </span>
      </header>

      <div className="brand__content">
        <p className="brand__tag">Tu negocio, mejor conectado</p>
        <h1 className="brand__title">
          Menos gestión.
          <br />
          Más posibilidades.
        </h1>
        <p className="brand__subtitle">
          Clientes, inventario y facturas en un solo lugar. Todo lo que
          necesitas para hacer crecer tu negocio.
        </p>

        <figure className="brand__testimonial">
          <blockquote className="brand__quote">
            “Ahora tenemos más tiempo para lo que realmente importa: crear.”
          </blockquote>
          <figcaption className="brand__author">
            <span className="brand__avatar">AM</span>
            <span>
              <strong>Ana Martínez</strong>
              <br />
              Fundadora de Forma Studio
            </span>
          </figcaption>
        </figure>
      </div>

      <footer className="brand__footer">
        <div className="brand__stat">
          <strong>+2.500</strong>
          <span>negocios crecen con nexo</span>
        </div>
        <div className="brand__secure">
          <ShieldCheck size={18} />
          Tus datos, siempre seguros
        </div>
      </footer>
    </aside>
  )
}