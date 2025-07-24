// utils/debugRedux.ts
import { store } from '@/app/redux/store';

export const debugReduxState = () => {
    const state = store.getState();
    
    console.log("=== DEBUG REDUX STATE ===");
    console.log("1. Full Redux State:", state);
    console.log("2. Auth State:", state.auth);
    console.log("3. Login State:", state.auth.login);
    console.log("4. Current User:", state.auth.login.currentUser);
    console.log("5. Access Token:", state.auth.login.currentUser?.access_token);
    console.log("6. User Role:", state.auth.login.currentUser?.vai_tro);
    console.log("7. Is Loading:", state.auth.login.isLoading);
    console.log("8. Error:", state.auth.login.error);
    
    // Debug localStorage
    const persistState = localStorage.getItem('persist:root');
    console.log("9. localStorage persist:root:", persistState);
    
    if (persistState) {
        try {
            const parsedRoot = JSON.parse(persistState);
            const authState = JSON.parse(parsedRoot.auth);
            console.log("10. Parsed Auth from localStorage:", authState);
            console.log("11. CurrentUser from localStorage:", authState.login?.currentUser);
        } catch (e) {
            console.error("12. Error parsing localStorage:", e);
        }
    }
    
    console.log("=== END DEBUG ===");
};

// Utility để gọi trong console browser
if (typeof window !== 'undefined') {
    (window as any).debugRedux = debugReduxState;
}

export default debugReduxState;