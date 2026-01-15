import { useEffect, useState, createContext, useContext } from "react"; 
import axios from "axios";

export const authContext = createContext({});

export const useAuth = () => useContext(authContext);

const AuthProvider = (props) => {
    const [user, setUser] = useState();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const result = await axios.get("http://localhost:8000/api/auth/me", {
                    withCredentials: true,
                    validateStatus: (status) => status < 500
                });

                if (result.status === 200) {
                    setUser(result.data);
                } else {
                    setUser(null);
                }
            } catch (error) {
                setUser(null);
            }
        };
        checkAuth();
    }, []);

    return (
        <authContext.Provider value={{ user, setUser }}>
            {props.children}
        </authContext.Provider>
    );
};

export default AuthProvider;