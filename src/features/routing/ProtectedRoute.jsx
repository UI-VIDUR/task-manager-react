import { AuthContext } from '@/contexts/AuthProvider'
import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom';
import { toast } from 'sonner'

function ProtectedRoute({ children }) {

    const {user} = useContext(AuthContext)

    if(!user){
        return <Navigate to="/" replace />
    }

    return children;
}

export default ProtectedRoute
