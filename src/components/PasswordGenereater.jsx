import { useState } from "react"

const PasswordGenereater = () => {
    const [value, setValue] = useState('')
    const [password, setPassword] = useState('')
    const [copy, setCopy] = useState(false)

    const generate = (e) => {
        e.preventDefault()
        const spreadChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-='

        let tem = []
        for (let i = 0; i <= value; i++) {
            const index = Math.floor(Math.random() * spreadChars.length)
            tem.push(spreadChars[index]);
        }
        setPassword(tem)
    }

    const copyPassword = () => {
        const passwords = password.join('');
        navigator.clipboard.writeText(passwords)
        setCopy(true)
        setTimeout(() => setCopy(false), 1000)
    }

    const handelEnter = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            generate()
        }
    }

    const clean = () => {
        setValue('')
        setPassword('')
    }
    return (
        <div className='flex justify-center items-center h-screen bg-zinc-300'>
            <div className="p-5 shadow rounded-sm bg-white relative">
                <h1 className="text-2xl font-semibold text-center">password generater app</h1>
                <p className="text-center text-sm">Random password generater</p>
                <form className="flex items-center mt-5 gap-4">
                    <input
                        value={value}
                        placeholder="Enter your password length"
                        type="number"
                        onChange={(e) => setValue(e.target.value)}
                        className="border outline-none p-3 w-100 rounded border-gray-300 focus:border-gray-600"
                    />

                    <button
                        disabled={!value}
                        onKeyDown={handelEnter}
                        onClick={generate}
                        className="px-5 py-3 disabled:opacity-80 opacity-100 disabled:cursor-not-allowed rounded-lg cursor-pointer bg-indigo-500 text-white ">
                        {
                            password ? 'Generated' : 'Generater'
                        }
                    </button>
                </form>

                {
                    password &&

                    <div className="flex justify-between items-center mt-5">
                        <p className="bg-gray-200 p-2 rounded ">
                            {password}
                        </p>
                        <button
                            onClick={copyPassword}
                            className="px-4 py-2 bg-green-600 text-white rounded transition-all duration-300 hover:scale-105 cursor-pointer">

                            {
                                copy ? 'copied !' : 'copy'
                            }
                        </button>

                    </div>
                }
                {
                    password &&

                    <button
                        onClick={clean}
                        className="px-4 py-2 absolute top-2 right-2 bg-rose-600 text-white rounded transition-all duration-300 hover:scale-105 cursor-pointer">clean</button>
                }
            </div>
        </div>
    )
}

export default PasswordGenereater