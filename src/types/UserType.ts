export type IUserType = {
    id: string;
    name: string;
    email: string;
    role: string;
    active: boolean;
    }

    export interface UserContextType  {
        user: IUserType | null;
        token : string | null;
        login: (user: IUserType | null) => void;
        logout: () => void;
    };