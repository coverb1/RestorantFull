import React, { useContext, useEffect, useState } from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

export const API_URL = import.meta.env.VITE_API_URL
const Add = () => {
    // const [loading,setloading]=useState(false)
    
    const [image, setimage] = useState()
    const [data, setdata] = useState({
        name: "",
        description: "",
        price: "",
        foodname: ""
    })
    const onchangehandler = (e) => {
        const name = e.target.name
        const value = e.target.value
        setdata(prev => ({ ...prev, [name]: value }))
    }
    const onhandlersubmit = async (e) => {
        e.preventDefault()
        if (!image) {
            toast.error("please upload image")
            console.log("no images")
            return
        }
        const formdata = new FormData()
        formdata.append("name", data.name)
        formdata.append("description", data.description)
        formdata.append("price", data.price)
        // formdata.append("category",Number(data.category))
        formdata.append("image", image)
        try {
            // setloading(true);
            const res = await axios.post(`${API_URL}/food`, formdata);
            console.log("data added well to frontend")
            toast.success(res.data.message)
            setdata({
                name: "",
                description: "",
                price: "",
                foodname: ""
            })
            setimage(false)
        }
        catch (error) {
            toast.error("Server error. Try again later!")
        }
        // finally{
        //     setloading(false)
        // }
    }
    //     useEffect(()=>{
    // console.log(data)
    // },[data])
    return (
        <div className='add-container'>
            <form className='flex-col' onSubmit={onhandlersubmit}>
                <div className='addimage-upload flex-col'>
                    <p>Upload image</p>
                    <label htmlFor="image">
                        <img src={image ? URL.createObjectURL(image) : assets.upload} alt="" className='uploaded image' />
                    </label>
                    <input type="file" id='image' onChange={(e) => setimage(e.target.files[0])} hidden />
                </div>
                <div className="addProduct-name flex-col">
                    <p>Product Name</p>
                    <input type="text" onChange={onchangehandler} value={data.name} name="name" placeholder='typehere' />
                </div>
                <div className='add-product-description flex-col'>
                    <p>Product Description</p>
                    <textarea name="description" id="" onChange={onchangehandler} value={data.description} rows="6" placeholder='write a content herer' required>
                    </textarea>
                </div>
                <div className="category-price">
                    {/* <div className="category flex-col">
    <p>product Name</p>
    <select onChange={onchangehandler} value={data.foodname} name="name">
        <option value="chapati">chapati</option>
        <option value="Humberg">Humberg</option>
        <option value="meat">meat</option>
        <option value="pirawu">Pirawu</option>
         <option value="salady">salady</option>
          <option value="spaghetti">spaghetti</option>
          <option value="chicken-meat">chicken-meat</option>
          
    </select>
</div> */}
                    <div className="addprice  flex-col">
                        <p>Product Price</p>
                        <input onChange={onchangehandler} value={data.price} type="number" name='price' placeholder='$20' />
                    </div>
                </div>
                <button type='submit' className='add-button'>
                    Add
                </button>
            </form>

        </div>
    )

}
export default Add