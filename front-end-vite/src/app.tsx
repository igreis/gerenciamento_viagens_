
export function App() {
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="max-w-3xl w-full px-6 text-center space-y-10">
        <p className="text-zinc-300 text-lg">Convide seus amigos e planeje sua proxima viagem</p>
        <div className="h-16 bg-zinc-900 px-4 rounded-xl flex items-center ">
          <input type="text" placeholder="Para onde voce vai?"/>
          <input type="text" placeholder="Quando?"/>

          <button>Continuar</button>
        </div>
        <p className="text-sm text-zinc-500">
          Ao planejar sua viagem pela plann.er voce automaticamente concorda com os nossos <br />
          <a className="text-zinc-300 underline" href="#">Termos de uso</a> e <a className="text-zinc-300 underline" href="#">politicas de privacidade</a>
        </p>
      </div>
    </div>
  )
}

