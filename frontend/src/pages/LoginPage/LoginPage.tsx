import { Mail, ArrowRight, ChevronDown, Globe, Hand } from 'lucide-react';
import { PasswordField } from '../../components/PasswordField';
import { BrandPanel } from '../../components/BrandPanel';
import { TextField } from '../../components/TextField';
import { Button } from '../../components/Button'
import { Checkbox } from '../../components/Checkbox'
import './LoginPage.css';

export function LoginPage() {
    return (
        <div className="login">
            <aside className="login__brand">
                <BrandPanel />
            </aside>
            <main className="login__form-area">
                <div className="login__lang">
                    <Globe size={16} />
                    Español
                    <ChevronDown size={14} />
                </div>

                <div className="login__center">
                    <span className="login__hand">
                        <Hand size={20} />
                    </span>
                    <h2 className="login__title">Qué bueno verte de nuevo</h2>
                    <p className="login__subtitle">
                        Inicia sesión y sigue haciendo crecer tu negocio.
                    </p>
                    <form className="login__form">
                        <TextField
                            label="Correo electrónico"
                            type="email"
                            placeholder="Ingrese su correo electrónico"
                            icon={<Mail size={18}/>}
                        />
                        <PasswordField
                            label="Contraseña"
                            placeholder="••••••••••••"
                        />
                        <div className="login__options">
                            <Checkbox label="Recuérdame" />
                            <a href="#" className="login__link">
                                ¿Olvidaste tu contraseña?
                            </a>
                        </div>
                        <Button type={"submit"}>
                            <ArrowRight size={18} />
                            Iniciar sesión
                        </Button>

                        <div className="login__divider">o continúa con</div>
                        <Button variant="outline">
                            <span className="login__google-icon">G</span>
                            Continuar con Google
                        </Button>

                        <p className="login__signup">
                            ¿Todavía no tienes una cuenta?{' '}
                            <a href='#' className="login__link">
                                Crear cuenta
                            </a>
                        </p>
                    </form>
                </div>

                <footer className="login__footer">
                    <span>© 2026 Facturapp. Todos los derechos reservados.</span>
                    <span>Privacidad · Ayuda</span>
                </footer>
            </main>
        </div>
    )
}