import { createContext, useContext } from "react";

export const contextValue = createContext({
    firstNameValue: "First Name",
    lastNameValue: "Last Name",
    updateFirstName: () => { },
    updateLastName: () => { },
});

export const contextProvideer = contextValue.Provider;

export default function UserContext() {
    return useContext(contextValue)
}