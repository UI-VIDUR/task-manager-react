import { Button } from '@/components/ui/button'
import { AuthContext } from '@/contexts/AuthProvider'
import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

function ProfilePage() {

    const {user, logout} = useContext(AuthContext)
    const navigate = useNavigate();

    if(!user){
        return <div>Loading...</div>
    }

    const handleLogout = () => {
        toast.success("Logged out successfully");
        logout();
        setTimeout(() => {
            navigate("/");
        }, 1000);
    }

  return (
    <div>
      {user.email}
      <Button variant="destructive" onClick={handleLogout}>Logout</Button>
    </div>
  )
}

export default ProfilePage
