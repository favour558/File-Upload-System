
const BASE_URL = import.meta.env.VITE_API_URL
//   TOKEN FUNCTION
 function getToken () {
  const token = localStorage.getItem ('token');
   return token
 };

    // REGISTER FUNCTION ROUTES
  export  async function registerUsers (data) {
        try {
            const res = await fetch (`${BASE_URL}/auth/register`,{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify (data)
            });
            
            // CHECKING RESPONSE
            if (!res.ok) {
              throw new Error (`Failed to Register user: ${res.status}`)
            }
            return res.json ();
        }catch (error) {
            throw error
        }
    }

    // LOGIN USER FUNCTION
    export async function loginUsers (data) {
        try {
            const response = await fetch (`${BASE_URL}/auth/login`,{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getToken()}`
                },
                body: JSON.stringify (data)
            })
            if (!response.ok) {
                throw new Error (`Failed to login: ${response.status}`)
            }
            return response.json ()
        }catch (error) {
            throw error
        }
    }

    // FUNCTION GETALLUSERS
    export async function getAllUsers () {
        try {
            const res = await fetch (`${BASE_URL}/users`,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getToken()}`
                }
            })
            if (!res.ok) {
                throw new Error (`Failed to get all users`)
            }
            return res.json ();
        }catch (error) {
            throw error
        }
    }


    //  CREATE USER FUNCTION 
    export async function createUsers (data) {
        try {
            const res = await fetch (`${BASE_URL}/users`,{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getToken()}`
                },
                body: JSON.stringify (data)
            })
            if (!res.ok) {
                throw new Error (`Failed to create new user: ${res.status}`)
            }
            return res.json ()
        }catch (error) {
            throw error
        }
    }

    //  UPDATE USER FUNCTION 
    export async function updateUser (id,formData) {
        try {
            const res = await fetch (`${BASE_URL}/users/${id}`,{
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getToken()}`
                },
                body: JSON.stringify (formData)
            })
            if (!res.ok) {
                throw new Error (`Failed to update user: ${res.status}`)
            }
            return res.json ();
        }catch (error) {
            throw error
        }
    }

    //  DELETE USER FUNCTION 
    export async function deleteUsers (id) {
        try {
            const res = await fetch (`${BASE_URL}/users/${id}`,{
                method: 'DELETE',
                headers: {
                 'Content-Type': 'application/json',
                 Authorization: `Bearer ${getToken()}`
                }
        })
         if (!res.ok) {
            throw new Error (`Failed to delete user: ${res.status}`)
         }
         return res.json ()
    }catch (err) {
        throw err
    }
}

//    FILEUPLOAD FETCH FUNCTION
  export async function uploadFile (formData) {
    try {
        const res = await fetch (`${BASE_URL}/files/upload`,{
            method: 'POST',
            headers: {
               Authorization: `Bearer ${getToken()}`
            },
            body: formData
        });
        if (!res.ok) {
            throw new Error (`Failed to uload file ${res.status}`)
        }
        return res.json();
    }catch (error) {
        throw error
    }
  }

//   GET ALL FILES FUNCTION 
export async function getAllFiles () {
    try {
        const res = await fetch (`${BASE_URL}/files`,{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${getToken ()}`
            },
        })
        if (!res.ok) {
            throw new Error (`Failed to get files: ${res.status}`)
        }
        return res.json ()
    }catch (error) {
        throw error
    }
}

    // DELETE FILES
    export async function deleteFile (id) {
        try  {
            const res = await fetch (`${BASE_URL}/files/${id}`,{
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getToken()}`
                }
            })
            if (!res.ok) {
                throw new Error (`Failed to delete file: ${res.status}`)
            }
            return res.json ();
        }catch (error) {
            throw error
        }
    }