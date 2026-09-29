import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { fetchLaptop,fetchPhones,fetchTablets,fetchMobile_Accessires } from "./ElectronicsAPI";

function ElectronicsDetails()
{

    const [electronic,setElectronic]=useState(null);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const {id} = useParams();

    useEffect( () => {

       const fetchProductDetails = async () =>
       {
            setLoading(true);
            setError("");

           try {
          
            const result = await Promise.allSettled([
            fetchPhones(),
            fetchLaptop(),
            fetchTablets(),
            fetchMobile_Accessires()  ])

           }
           catch(error)
           {

           }

       }

       fetchProductDetails();

    }, [id])

}

export default ElectronicsDetails;