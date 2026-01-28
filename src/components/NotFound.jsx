import { useNavigate } from "react-router-dom"

const NotFound = () => {
const navigate = useNavigate()
    const navigateHome = () => {
        navigate('/')
    }
    return (
        <div className="flex justify-center items-center w-full h-screen flex-col gap-2">
            <h1>NotFound !</h1>
            <button
                onClick={navigateHome}
                className="cursor-pointer px-4 py-2 bg-black/30 backdrop-blur-md text-white rounded-lg  font-semibold">Go to Home Page</button>
        </div>
    )
}

export default NotFound