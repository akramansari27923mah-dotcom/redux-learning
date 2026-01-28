import { useDispatch } from "react-redux"
import { useEffect, useState } from "react"
import { storeProduct } from "../redux/slices/products.slice"
import { useNavigate } from "react-router-dom"
const Products = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [loader, setLoader] = useState(false)
    const [product, setProduct] = useState([])
    useEffect(() => {
        const req = async () => {
            setLoader(true)
            try {
                const res = await fetch('https://fakestoreapi.com/products')
                const data = await res.json()
                setProduct(data);
            }
            catch (err) {
                console.log(err.message);

            }
            finally {
                setLoader(false)
            }
        }
        req()
    }, [])

    const viewProducts = (item) => {
        dispatch(storeProduct(item));
        navigate('/product-details')
    }

    if (loader)
        return (
            <div className="flex justify-center items-center w-full h-screen overflow-hidden">
              <img src="/loader.gif"
                className="w-full object-cover"
              />
            </div>
        )

    return (
        <div>
            <div className='md:w-9/12 mx-auto min-h-screen py-10 flex flex-col items-center justify-center gap-10'>
                <div className="text-center shadow p-5 bg-white w-fit rounded-2xl">
                    <h1 className="font-medium text-2xl">Redux App</h1>
                    <p className="text-sm">click buttons and see products details</p>
                </div>

                <div className="grid md:grid-cols-4 gap-5 w-9/12 md:w-full">
                    {
                        product.map((item, index) => (
                            <div key={index} className="shadow-xl rounded-sm flex p-4 gap-2 flex-col">
                                <img src={item.image}
                                    className="w-40 h-40 object-contain"
                                    alt={item.title} />
                                <h1 className="font-semibold">{item.title.slice(0, 20)}</h1>
                                <label className="font-semibold">₹{item.price}</label>
                                <button
                                    onClick={() => viewProducts(item)}
                                    className="px-4 py-2 cursor-pointer text-center font-semibold bg-green-500 text-white rounded-lg"
                                    to='/product-details'>Check Details
                                </button>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Products