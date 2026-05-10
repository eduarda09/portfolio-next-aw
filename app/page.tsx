import React from 'react';
import { FaGithub, FaLinkedin, FaExternalLinkAlt } from 'react-icons/fa';
import { IoMdMail } from 'react-icons/io';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-purple-100">
      <header className="max-w-2xl mx-32 pt-20 px-6">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Seu Nome</h1>
        <p className="mt-4 text-lg text-slate-600 leading-relaxed">
          Curso | Profissão
        </p>
        <div className="mt-6 flex gap-5 text-2xl text-slate-400">
          <a href="#" className="hover:text-blue-600 transition-colors"><FaLinkedin /></a>
          <a href="#" className="hover:text-black transition-colors"><FaGithub /></a>
          <a href="#" className="hover:text-purple-600 transition-colors"><IoMdMail /></a>
        </div>
      </header>

      <main className="max-w-2xl mx-32 py-16 px-6 space-y-20">
        
        {/* Educação */}
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-6">Formação</h2>
          <div className="border-l-2 border-slate-100 pl-6">
            <h3 className="font-medium text-slate-900">Engenharia de Computação</h3>
            <p className="text-slate-500 text-sm italic">UFPE • 2022 — Presente</p>
          </div>
        </section>

        {/* Experiências */}
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-6">Experiência</h2>
          <div className="space-y-10">
            <div className="group">
              <h3 className="font-medium text-slate-900 group-hover:text-purple-600 transition-colors flex items-center gap-2">
                Estágio em Análise de Dados <FaExternalLinkAlt className="text-[10px]" />
              </h3>
              <p className="text-slate-500 text-sm mb-2 font-light">Grupo Boticário • 2025 — Presente</p>
              <p className="text-slate-600 leading-relaxed">
                Foco em performance de vendas, dashboards em Looker Studio e automação com Python.
              </p>
            </div>
          </div>
        </section>

        {/* Competências & Línguas */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-6">Tecnologias</h2>
            <div className="flex flex-wrap gap-2">
              {['React.js', 'Next.js', 'TypeScript', 'SQL', 'Python'].map((tech) => (
                <span key={tech} className="bg-slate-50 px-3 py-1 rounded text-sm border border-slate-100 text-slate-600">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-6">Idiomas</h2>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><b className="text-slate-900">Português:</b> Nativo</li>
              <li><b className="text-slate-900">Inglês:</b> Avançado</li>
            </ul>
          </div>
        </section>

      </main>

      <footer className="max-w-2xl mx-32 py-10 px-6 border-t border-slate-50 text-center">
        <p className="text-[10px] text-slate-400 uppercase tracking-widest">
          { "Feito com <> e <3 </>" }
        </p>
      </footer>
    </div>
  );
}