import { createContext, useContext, useEffect, useState } from "react";
import { dummyChats, dummyUserData } from "../assets/assets";
import axios from 'axios';
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';


const AppContext = createContext()

export const AppContextProvider = ({ children })=>{

    // NOTE: useNavigate() removed from here because AppContextProvider is rendered OUTSIDE <Router>.
    // Components that need navigation should call useNavigate() directly within their own scope.
    const [user, setUser] = useState(null);
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [token, setToken] = useState(localStorage.getItem('token') || null)
    const [loadingUser, setLoadingUser] = useState(true)

    const fetchUser = async () => {
        try {
           const { data } = await axios.get('/api/user/data', {headers: {Authorization: token}})
           if(data.success){
            setUser(data.user)
           }else{
            toast.error(data.message)
           }
        } catch (error) {
            toast.error(error.message)
        }finally{
            setLoadingUser(false)
        }
    }

    // NOTE: Navigation removed from createNewChat - components should handle navigation themselves.
    // This function now only creates the chat and fetches updated chat list.
    const createNewChat = async () => {
        try {
            if(!user) return toast('Login to create a new chat')
            // Navigation should be handled by the calling component using useNavigate()
            await axios.get('/api/chat/create', {headers: {Authorization: token}})
            await fetchUsersChats()
        } catch (error) {
            toast.error(error.message)
        }
    }


    const fetchUsersChats = async () => {
       try {
        const {data} = await axios.get('/api/chat/get', { headers: { Authorization: token}})
        if(data.success){
            setChats(data.chats)
            // If the user has no chats, create one
            if(data.chats.length === 0){
                await createNewChat();
                return fetchUsersChats()
            }else{
                setSelectedChat(data.chats[0])
            }
        }else{
            toast.error(data.message)
        }
       } catch (error) {
            toast.error(error.message)
       }
    }

    useEffect(()=>{
        if(theme === 'dark'){
           document.documentElement.classList.add('dark');
        }else{
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme)
    },[theme])


    useEffect(()=>{
        if(user){
            fetchUsersChats()
        }
        else{
            setChats([])
            setSelectedChat(null)
        }
    },[user])

    useEffect(()=>{
        if(token){
            fetchUser()
        }else{
            setUser(null)
            setLoadingUser(false)
        }
        
    },[token])

    // NOTE: 'navigate' removed from context - components should use useNavigate() hook directly
    const value = {
        user, setUser, fetchUser, chats, setChats, selectedChat, setSelectedChat, theme, setTheme, createNewChat, loadingUser, fetchUsersChats, token, setToken, axios
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = ()=> useContext(AppContext)