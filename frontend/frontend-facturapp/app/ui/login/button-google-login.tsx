import styles from '@/app/ui/css/form.module.css'
import {FcGoogle} from 'react-icons/fc'

export default function ButtonGoogleLogin() {
  return (
    <div>
      <link 
        rel="stylesheet" 
        href="https://googleapis.com" 
      />
      <button className={`${styles.button_login_google} flex flex-row items-center justify-center gap-3 mt-6 w-full px-6 py-3 text-sm font-medium text-white md:text-base`}>
        <FcGoogle /> <span>Continuar con Google</span>
      </button>
    </div>
  );
}
