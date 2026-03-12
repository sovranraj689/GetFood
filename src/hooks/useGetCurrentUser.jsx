import react, { useEffect } from "react"
import axios from 'axios'

function useGetCurrentUser() {
    useEffect(() => {
        const fetchUser = async() => {
            try {
                const result=await axios.get(`${serverUrl}/api/user/current`, {withCredentials:true})
                console.log(result)
            } catch (error) {
                console.log(error)
            }
        }
    })
}

export default useGetCurrentUser