import { createContext, useState } from "react";
import menuData from "../components/menu.json";

export const MenuContext = createContext();

export const MenuProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState(menuData);

  return (
    <MenuContext.Provider
      value={{
        menuItems,
        setMenuItems,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};