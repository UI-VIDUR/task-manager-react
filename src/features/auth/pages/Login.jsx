import { LoginForm } from '@/components/login-form'
import { AuthContext } from '@/contexts/AuthProvider';
import { GalleryVerticalEnd } from 'lucide-react'
import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner'

function Login() {

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const validUser = {
        email: "vidur@gmail.com",
        password: "vidur@123"
    }

    const handlelogin = ({email, password}) => {
        toast.loading("Logging in...");
        try {
            if(email === validUser.email && password === validUser.password){
                // login success
                setTimeout(() => {
                    toast.dismiss();
                    toast.success("Login Successful");
                    login({email });
                    navigate("/profile");
                }, 2000)
            }else{
                throw new Error("Invalid Credentials");
            }
            
        } catch (error) {
            setTimeout(() => {
                toast.dismiss();
                toast.error(error.message);
            }, 2000)
        } finally {
            toast.dismiss();
        }
    }

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Task Manager
        </a>
        <LoginForm onSubmit={handlelogin} />
      </div>
    </div>
  )
}

export default Login
