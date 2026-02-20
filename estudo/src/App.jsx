import ImageAnimated from "../src/assets/game-day-animate.svg";

function App() {
  return (
    <div className="w-full h-screen bg-slate-900 flex">
      {/* Esquerdo */}
      <div className="w-1/2 h-full p-12 flex justify-center items-center flex-col">
        <h1 className="text-[#81FDD5] text-6xl font-semibold">
          Faça login <br />
          E entre para o nosso time
        </h1>

        <img src={ImageAnimated} alt="Imagem animada" className="w-187.5" />
      </div>
      {/* Direita */}
      <div className="w-1/2 h-full p-12 flex justify-center items-center flex-col">
          <form className="w-96 h-96 bg-purple-900 rounded-2xl shadow-2xl flex justify-center items-center flex-col">
            <h1 className="text-emerald-400 text-5xl font-semibold"> Login </h1>
            
            <div className="flex flex-col">
              <label htmlFor="user" className="text-white">Usuário</label>
              <input type="text" placeholder="Usuario" className="bg-purple-500 px-2 py-1.5 placeholder:text-gray-300 text-white rounded-md shadow-md"/>
            </div>

            <div className="flex flex-col">
              <label htmlFor="user" className="text-white">Senha</label>
              <input type="password" placeholder="Senha" className="bg-purple-500 px-2 py-1.5 placeholder:text-gray-300 text-white rounded-md shadow-md"/>
            </div>
            
          </form>
      </div>
    </div>
  )
}

export default App
