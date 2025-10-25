import { createContext } from "react";
import { useState } from "react";

export const WatchListContext = createContext();

export const  WatchListProvider = ({children}) => {
    const [watchList, setWatchList] = useState([]);

    const toggleWatchList = (movie) => {
        const index = watchList.findIndex((m) => m.id === movie.id);
        if (index === -1) {
            setWatchList([...watchList, movie]);
        } else {
            const newList = [...watchList];
            newList.splice(index, 1);
            setWatchList(newList);
        }
};    
    return (
        <WatchListContext.Provider value={{watchList, toggleWatchList}}>
            {children}
        </WatchListContext.Provider>
    );
}   
// export default WatchListContext;