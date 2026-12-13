

const BASE_URL = "https://dummyjson.com/products/category";

export const menCloth = async () =>
{
    try {
        const response = await fetch(`${BASE_URL}/mens-shirts`);

        if(!response.ok)
        {
            throw new Error("Failed to fetch men's shirts");
        }

        return response.json();
    }
    catch(error)
    {
        console.log("Error: ",error.message);
    }
}

export const womenCloth = async () =>
{
     try {
        const response = await fetch(`${BASE_URL}/womens-dresses`);

        if(!response.ok)
        {
            throw new Error("Failed to fetch women's dresses");
        }

        return response.json();
    }
    catch(error)
    {
        console.log("Error: ",error.message);
    }
}

export const womenTops = async () =>
{
     try {
        const response = await fetch(`${BASE_URL}/tops`);

        if(!response.ok)
        {
            throw new Error("Failed to fetch women's tops");
        }

        return response.json();
    }
    catch(error)
    {
        console.log("Error: ",error.message);
    }
}

export const mensShoes = async () =>
{
     try {
        const response = await fetch(`${BASE_URL}/mens-shoes`);

        if(!response.ok)
        {
            throw new Error("Failed to fetch men's shoes");
        }

        return response.json();
    }
    catch(error)
    {
        console.log("Error: ",error.message);
    }
}

export const womensShoes = async () =>
{

     try {
        const response = await fetch(`${BASE_URL}/womens-shoes`);

        if(!response.ok)
        {
            throw new Error("Failed to fetch women's shoes");
        }

        return response.json();
    }
    catch(error)
    {
        console.log("Error: ",error.message);
    }

}