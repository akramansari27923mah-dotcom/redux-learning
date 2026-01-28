import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
const Products_Details = () => {
    const { productSlice } = useSelector((res) => res)
    const navigate = useNavigate()
    if (!productSlice)
        return (
            <div>
                <h1 className="text-6xl text-center py-10 ">Data not avilable in redux store</h1>
            </div>
        )

    const navigateProduct = () => {
        navigate('/products')
    }
    return (
        <div className="bg-gray-400 w-full min-h-screen px-8 py-2 flex flex-col justify-center items-center">
            <button
                onClick={navigateProduct}
                className="cursor-pointer px-4 py-2 bg-black/30 backdrop-blur-md text-white rounded-lg absolute top-5 left-5 font-semibold">Go to Product</button>
            <div className="flex flex-col bg-white px-8 py-6 min-h-100 rounded-2xl shadow items-center md:w-4/12 mx-auto gap-5">
                <img className="w-50 h-50 object-contain " src={productSlice.image} alt="" />
                <h1 className="font-semibold">{productSlice.title}</h1>
                <label className="font-semibold">₹{productSlice.price}</label>
                <p className="text-sm text-gray-500">{productSlice.description}</p>
                <div className="flex gap-5">
                    <button className="px-4 text-nowrap py-2 cursor-pointer bg-rose-500  text-white rounded-lg">{productSlice.category}</button>
                    <button className="px-4 text-nowrap py-2 cursor-pointer bg-green-500 text-white rounded-lg">Buy Now</button>
                </div>
            </div>
        </div>
    )
}

export default Products_Details