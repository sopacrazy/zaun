import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Layout, Smartphone, Monitor } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
    {
        id: 1,
        title: "E-commerce Premium",
        category: "Vendas Online",
        type: "Web Store",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
        desc: "Plataforma completa com checkout otimizado e painel administrativo."
    },
    {
        id: 2,
        title: "Sistema Escolar",
        category: "Gestão",
        type: "SaaS",
        image: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?q=80&w=2672&auto=format&fit=crop",
        desc: "Controle de notas, frequências e comunicação integrada com pais."
    },
    {
        id: 3,
        title: "App de Delivery",
        category: "Mobile",
        type: "Progressive Web App",
        image: "https://images.unsplash.com/photo-1526367793999-3414097a270d?q=80&w=2670&auto=format&fit=crop",
        desc: "Interface rápida e fluida para pedidos em tempo real."
    },
    {
        id: 4,
        title: "Landing Page Imobiliária",
        category: "Conversão",
        type: "One Page",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2573&auto=format&fit=crop",
        desc: "Design focado em captura de leads e apresentação de empreendimentos."
    },
    {
        id: 5,
        title: "Portal de Notícias",
        category: "Conteúdo",
        type: "CMS Customizado",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2670&auto=format&fit=crop",
        desc: "Sistema escalável para alta demanda de tráfego e conteúdo."
    },
    {
        id: 6,
        title: "Dashboard Financeiro",
        category: "Business Intelligence",
        type: "Web App",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
        desc: "Visualização de dados complexos em tempo real com relatórios automáticos."
    }
];

const Portfolio = () => {
    return (
        <div className="min-h-screen bg-ink text-paper">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-paper/10 bg-ink/80 backdrop-blur-md">
                <div className="max-w-[1800px] mx-auto px-6 h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 hover:text-volt transition-colors font-mono text-xs uppercase tracking-widest">
                        <ArrowLeft className="w-4 h-4" /> Voltar para Home
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-volt flex items-center justify-center">
                            <span className="text-ink font-black">Z</span>
                        </div>
                        <span className="font-display text-xl font-black uppercase tracking-tighter">Zaun Portfolio</span>
                    </div>
                </div>
            </header>

            <main className="pt-32 pb-24 px-6 md:px-12 max-w-[1800px] mx-auto">
                {/* Intro */}
                <div className="mb-24">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-mono text-xs uppercase tracking-widest text-volt mb-4 block"
                    >
                        Showcase
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-display text-6xl md:text-8xl font-black uppercase leading-none tracking-tighter mb-8"
                    >
                        Projetos <br /> <span className="text-stroke">Selecionados.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-2xl text-lg text-paper/60 leading-relaxed"
                    >
                        Nesta seção você encontra exemplos de sistemas e websites que demonstram nosso padrão de qualidade, performance e design.
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className="group"
                        >
                            <div className="relative aspect-video overflow-hidden brutal-border mb-6">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-ink/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                    <a
                                        href="https://wa.me/5591984497134"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="volt-btn flex items-center gap-2"
                                    >
                                        Ver Demonstração <ExternalLink className="w-4 h-4" />
                                    </a>
                                </div>
                                <div className="absolute top-4 right-4 flex gap-2">
                                    <div className="bg-ink/80 backdrop-blur-md p-2 rounded-full border border-paper/10">
                                        <Monitor className="w-4 h-4 text-paper/60" />
                                    </div>
                                    <div className="bg-ink/80 backdrop-blur-md p-2 rounded-full border border-paper/10">
                                        <Smartphone className="w-4 h-4 text-paper/60" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-display text-2xl font-black uppercase group-hover:text-volt transition-colors">{project.title}</h3>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-paper/40">{project.type} // {project.category}</span>
                                    </div>
                                    <Layout className="w-5 h-5 text-volt" />
                                </div>
                                <p className="text-sm text-paper/60 leading-relaxed mt-2">{project.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-32 p-12 md:p-24 bg-volt text-ink flex flex-col items-center text-center">
                    <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-8 leading-none">
                        Tem um projeto em mente?
                    </h2>
                    <p className="max-w-xl text-lg font-bold uppercase tracking-tighter mb-12 opacity-80">
                        Vamos transformar sua ideia em um sistema épico. Atendimento direto via WhatsApp.
                    </p>
                    <a href="https://wa.me/5591984497134" target="_blank" rel="noopener noreferrer" className="bg-ink text-volt font-black uppercase tracking-tighter px-12 py-6 text-xl transition-transform hover:-translate-y-2">
                        Iniciar Agora
                    </a>
                </div>
            </main>

            <footer className="p-12 border-t border-paper/10 text-center font-mono text-[10px] uppercase tracking-widest opacity-30">
                <p>© 2025 Zaun Digital - Portfolio Showcase</p>
            </footer>
        </div>
    );
};

export default Portfolio;
