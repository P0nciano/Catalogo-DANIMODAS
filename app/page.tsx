import  prisma  from "@/lib/prisma"

export default async function Home() {
  const produtos = await prisma.produto.findMany({
    include: { variacoes: true },
  })

  // Agrupa variações por cor e tamanho
  function getTamanhosDisponiveis(variacoes) {
    const tamanhos = ["P", "M", "G", "GG"];
    return tamanhos.map(tam => ({
      nome: tam,
      disponivel: variacoes.some(v => v.tamanho === tam && v.estoque > 0)
    }));
  }

  return (
    <main className="min-h-screen bg-[#f9f6f2] p-8 flex flex-col items-center">
      <div className="w-full max-w-6xl flex flex-col md:flex-row gap-12 items-start justify-center">
        {/* Lado esquerdo: texto grande */}
        <div className="flex-1 flex flex-col items-start justify-center pl-2">
          <h1 className="text-5xl md:text-6xl font-serif text-[#7c4a3a] leading-tight mb-4" style={{fontWeight: 400}}>
            Kimono +<br />short saia<br />Viviane
          </h1>
          <p className="text-[#7c4a3a] text-lg mb-2">Conjunto não acompanha a blusa.</p>
          <p className="text-[#7c4a3a] text-3xl font-serif mb-8">R$ 139,90</p>
          <div className="mt-8 mb-2">
            <span className="text-4xl font-serif text-[#7c4a3a]">Moda Slim<br />36 ao 46</span>
          </div>
        </div>

        {/* Lado direito: cards de imagens */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {produtos.map((produto) => (
            <div
              key={produto.id}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center"
            >
              <img
                src={produto.imagemUrl}
                alt={produto.nome}
                className="rounded-lg mb-4 w-full h-80 object-cover"
              />
              {/* Tamanhos como bolinhas */}
              <div className="flex flex-col items-center w-full mb-2">
                <div className="flex gap-2 text-[#7c4a3a] text-sm mb-1">
                  {getTamanhosDisponiveis(produto.variacoes).map(t => (
                    <span key={t.nome}>{t.nome}</span>
                  ))}
                </div>
                <div className="flex gap-2 mb-2">
                  {getTamanhosDisponiveis(produto.variacoes).map(t => (
                    <span
                      key={t.nome}
                      className={`w-4 h-4 rounded-full border-2 ${t.disponivel ? 'bg-green-500 border-green-700' : 'bg-red-400 border-red-700'}`}
                    />
                  ))}
                </div>
              </div>
              <a
                href={`https://wa.me/5511999999999?text=${encodeURIComponent(
                  `Olá! Tenho interesse no produto: ${produto.nome}`
                )}`}
                target="_blank"
                className="w-full flex justify-center"
              >
                <button className="bg-green-400 hover:bg-green-500 text-[#222] font-semibold px-6 py-2 rounded-full shadow transition-all">
                  FALAR NO WHATSAPP
                </button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}