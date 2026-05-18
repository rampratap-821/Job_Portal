import React, { useEffect, useState } from 'react'
import AppContext from './AppContext'
import { JobData } from '../DummyJson/JobJson'


const AppState = (props) => {
    const[datas,setData] = useState([])
    const[datas2,setData2] = useState([])
    const[show,setShow] = useState(false)

   useEffect(()=>{
    setData(JobData)
    setData2(JobData)
   },[])

    


    return (
        <AppContext.Provider value={{
         datas,
         setData,
         datas2,
         setData2,
         show,
         setShow
        }}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppState
