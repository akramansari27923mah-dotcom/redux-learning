import { useNavigate } from "react-router-dom"
const Home = () => {
    const nav = useNavigate()
    const navigate = () => {
        setTimeout(() => {
            nav('/products')
        }, 300);
    }

    return (
        <div className="flex justify-center items-center w-full h-screen">
            <button
                onClick={navigate}
                className="px-4 py-2 bg-indigo-500 text-white rounded-lg font-semibold cursor-pointer">Click Here !</button>
        </div>
    )
}

export default Home