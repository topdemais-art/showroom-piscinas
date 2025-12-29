"use client";

import { Droplets, Shield, Clock, Headphones, Ruler, Users, Crown } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-8 px-4 text-center shadow-lg">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Droplets className="w-10 h-10" />
          <h1 className="text-3xl sm:text-4xl font-bold">Top Demais Piscinas</h1>
        </div>
        <p className="text-cyan-50 text-lg sm:text-xl">Showroom Digital Premium</p>
      </header>

      {/* Intro */}
      <section className="py-8 px-4 text-center bg-gradient-to-b from-blue-50 to-white">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
          Transforme seu espaço em um oásis
        </h2>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
          Conheça nossos modelos exclusivos e descubra como realizamos seu sonho com qualidade premium
        </p>
      </section>

      {/* Galeria de Tamanhos Populares */}
      <section className="py-12 px-4 bg-white">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8">
          Tamanhos Populares
        </h2>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* Modelo Compacto */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 hover:shadow-cyan-200 transition-all duration-300">
            <div className="relative h-64 sm:h-80 bg-gradient-to-br from-cyan-100 to-blue-100">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
                alt="Piscina Compacta 3x2m em área gourmet moderna"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-cyan-500 text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2">
                <Ruler className="w-5 h-5" />
                3x2m
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                <Ruler className="w-6 h-6 text-cyan-500" />
                Modelo Compacto
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Perfeito para áreas gourmet e espaços reduzidos. Acabamento moderno com revestimento premium, 
                ideal para quem busca sofisticação em ambientes compactos.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                  Área Gourmet
                </span>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  Espaço Reduzido
                </span>
                <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                  Acabamento Premium
                </span>
              </div>
            </div>
          </div>

          {/* Modelo Família */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 hover:shadow-blue-200 transition-all duration-300">
            <div className="relative h-64 sm:h-80 bg-gradient-to-br from-blue-100 to-cyan-100">
              <img
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop"
                alt="Piscina Família 4x2m em quintal residencial gramado"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2">
                <Users className="w-5 h-5" />
                4x2m
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                <Users className="w-6 h-6 text-blue-600" />
                Modelo Família
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                O equilíbrio perfeito entre conforto e espaço. Ideal para quintais residenciais gramados, 
                proporcionando momentos inesquecíveis com toda a família.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  Quintal Residencial
                </span>
                <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                  Tamanho Ideal
                </span>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  Lazer em Família
                </span>
              </div>
            </div>
          </div>

          {/* Modelo Mansão */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 hover:shadow-cyan-300 transition-all duration-300">
            <div className="relative h-64 sm:h-80 bg-gradient-to-br from-cyan-200 to-blue-200">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop"
                alt="Piscina Mansão 6x9m com deck de madeira e iluminação premium"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2">
                <Crown className="w-5 h-5" />
                6x9m
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                <Crown className="w-6 h-6 text-cyan-500" />
                Modelo Mansão
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Alto padrão para projetos exclusivos. Deck de madeira nobre, borda infinita e iluminação 
                noturna de LED. O luxo que você merece em cada detalhe.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                  Alto Padrão
                </span>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  Deck Premium
                </span>
                <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">
                  Borda Infinita
                </span>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  Iluminação LED
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infográfico 3D da Obra */}
      <section className="py-12 px-4 bg-gradient-to-b from-blue-50 to-cyan-50">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-3">
          Como realizamos seu sonho
        </h2>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          Processo completo com tecnologia e qualidade em cada etapa
        </p>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Fase 1 */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-cyan-500 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-lg">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Escavação e Gabarito
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Preparação do terreno com precisão milimétrica. Utilizamos equipamentos modernos para 
                  garantir nivelamento perfeito e fundação sólida para sua piscina.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm">
                    Topografia Precisa
                  </span>
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    Equipamentos Modernos
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Fase 2 */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-blue-600 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-lg">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Estrutura de Ferro e Hidráulica Reforçada
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Armação estrutural com ferro CA-50 e sistema hidráulico completo. Tubulações de alta 
                  resistência e pontos estratégicos para filtração e iluminação.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    Ferro CA-50
                  </span>
                  <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm">
                    Sistema Hidráulico Premium
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Fase 3 */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-cyan-500 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-lg">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Impermeabilização e Revestimento Premium
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Aplicação de manta impermeável de alta performance e revestimento em porcelanato ou 
                  vinil premium. Garantia total contra infiltrações.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm">
                    Manta Impermeável
                  </span>
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    Revestimento Premium
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Fase 4 */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-blue-600 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-lg">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Paisagismo e Entrega Final
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Acabamento paisagístico com deck, iluminação LED e tratamento da água. Entrega completa 
                  com treinamento de manutenção e garantia estendida.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    Paisagismo Completo
                  </span>
                  <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm">
                    Iluminação LED
                  </span>
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                    Treinamento Incluso
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-12 px-4 bg-white">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-3">
          Diferenciais Top Demais
        </h2>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          O que nos torna referência em piscinas premium
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Garantia de Estanqueidade */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-cyan-100">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Garantia de Estanqueidade
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Garantia estendida contra vazamentos e infiltrações. Sua tranquilidade é nossa prioridade.
            </p>
          </div>

          {/* Rapidez na Entrega */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Rapidez na Entrega
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Cronograma otimizado sem perder qualidade. Sua piscina pronta no prazo combinado.
            </p>
          </div>

          {/* Suporte Técnico Pós-Obra */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-cyan-100">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Headphones className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Suporte Técnico Pós-Obra
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Assistência completa após a entrega. Estamos sempre disponíveis para você.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-8 px-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Droplets className="w-8 h-8" />
          <h3 className="text-2xl font-bold">Top Demais Piscinas</h3>
        </div>
        <p className="text-cyan-50 mb-4">
          Transformando sonhos em realidade desde 2010
        </p>
        <p className="text-sm text-cyan-100">
          Showroom Digital Premium - Portfólio Exclusivo
        </p>
      </footer>
    </div>
  );
}
