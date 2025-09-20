export interface IUserContextType {
    user: string | null;
    signIn: (user: string, callback: () => void) => void;
    signOut: (callback: () => void) => void;
}
