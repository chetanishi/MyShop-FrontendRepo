

const BASE_URL= "https://dummyjson.com/"

export const fetchPhones = async () =>
{
    const response = await fetch(`${BASE_URL}/products/category/smartphones`)

    if(!response.ok)
    {
        throw new Error("Error To Fetch SmartPhones");
     }

    return response.json();
}

export const fetchLaptop = async () =>
{
    const response = await fetch(`${BASE_URL}/products/category/laptops`)

    if(!response.ok)
    {
        throw new Error("Error To Fetc Laptop");
    }

    return response.json();
}

export const fetchTablets = async () =>
{
    const response=await fetch(`${BASE_URL}/products/category/tablets`);

     if(!response.ok)
     {
        throw new Error("Failed To Fetch Tablets Data");
     }
       return response.json();
}

export const fetchMobile_Accessires = async () =>
{
    const response = await fetch(`${BASE_URL}/products/category/mobile-accessories`);

    if (!response.ok) {
         throw new Error("Failed To Fetch Mobile_Accessires Data");
    }

     return response.json();
}