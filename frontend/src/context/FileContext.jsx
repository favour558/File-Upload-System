  import { uploadFile } from "../service/api";
  import { getAllFiles } from "../service/api";
  import { deleteFile } from "../service/api";
import { createContext,useContext,useEffect,useState} from "react";

 const FileContext = createContext ();

//    EXPORT FUNCTION 
export function FileProvider ({children}) {
  
    //   DECALRING STATES
    const [files,setFiles] = useState([]);
    const [loading,setLoading] =  useState (false);
    const [error,setError] = useState (null);

    //   FECTH FILES FUNCTION 
    async function fetchFiles () {
        setLoading (true);
        setError (null);
        try {
         const data = await getAllFiles ();
         setFiles (data.files || data)
        }catch (error) {
          setError (error.message)
        }finally {
            setLoading (false)
        }
    }
        // CALLING FETCH FILES INSIDE USEEFFECT
        useEffect (() => {
            fetchFiles()
        },[]);

    //    CREATE FILES FUNCTION 
    async function createFile (file) {
        try {
            const formData = new FormData();
            formData.append ('file',file);
           await uploadFile (formData);
            fetchFiles ();
        }catch (error) {
            throw error
        }finally {
            setLoading (false)
        }
    }

    //   DELETE FILE FUNCTION
    async function removeFile (id) {
        try {
            await deleteFile (id);
            fetchFiles ();
        }catch (error) {
            throw error
        }finally {
            setLoading (false)
        }
    }

        


    return (
        <FileContext.Provider value={{loading,error,files,createFile,removeFile}}>{children} </FileContext.Provider>
    )
}
 export function useFile () {
    return useContext (FileContext)
 }

//  