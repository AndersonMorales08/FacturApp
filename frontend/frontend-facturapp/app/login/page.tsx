'use client';

import styles from '@/app/ui/css/form.module.css'
import ButtonGoogleLogin from '@/app/ui/login/button-google-login';
import {useRouter} from 'next/navigation';

export default function Page() {
    const router = useRouter();

    function handleButton() {
        console.log('Button clicked');
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log('Form submitted');

        router.push('./register');
    }


    return (
        <div className='w-full'>
            <div className="md:mb-[2rem]">
                <div className="flex flex-col justify-center gap-1">
                    <p className="color-text text-xl font-bold">Inicia sesión</p>
                    <p className="color-text">Accede a tu panel de facturación e inventario.</p>
                </div>
            </div>

            <div className="w-full">
                <ButtonGoogleLogin/>
            </div>

            <div className="flex flex-row items-center justify-center gap-2 my-10">
                <div
                    className='flex flex-1 h-[1px] bg-zinc-500'
                />
                <span className='flex items-center justify-center text-zinc-500'> o con tu correo</span>
                <div
                    className='flex flex-1 h-[1px] bg-zinc-500'
                />
            </div>
            <form onSubmit={handleSubmit}>
                <div className="flex flex-col gap-12">
                    
                    <div className="flex flex-col gap-2">
                        <label className={styles.label} htmlFor="email">Correo electrónico</label>
                        <input className={`${styles.input} ${styles.input_field}`} type="email" name="email" placeholder="Correo electrónico" />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className={`${styles.label} flex flex-row justify-between justify-content`} htmlFor="password">Contraseña <span className={`${styles.icon_color} underline`}>¿Olvidaste tu contraseña?</span></label>
                        <input className={`${styles.input} ${styles.input_field}`} type="password" name="password" placeholder="Contraseña" />
                    </div>       

                    <div className="flex flex-row gap-2">
                        <input className={`${styles.input} ${styles.input_checkbox}`} type="checkbox" name="remember" id="remember" />       
                        <label className={styles.label} htmlFor="remember">Mantener sesión iniciada</label>
                    </div>
                </div>
                
                <div className="grid grid-cols-[1fr_1fr_1fr] my-5">
                    <div></div>
                    <div className="flex flex-col gap-3 items-center justify-content">
                        <button className={`${styles.button_color} mt-6 w-full rounded-lg px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-green-600 md:text-base`} type="submit" onClick={handleButton}>Iniciar sesión</button>
                        <p className={`${styles.primary_color_text} flex flex-row gap-2 items-center justify-content`}>¿No tienes cuenta? <span className={`${styles.icon_color} underline`}>Regístrate</span></p>
                    </div>
                    <div></div>
                </div>
                
            </form>
        </div>
    );
}