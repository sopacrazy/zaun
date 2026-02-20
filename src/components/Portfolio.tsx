import React from 'react';
import { motion } from 'motion/react';
import {
    ArrowLeft,
    ShoppingCart,
    GraduationCap,
    Bike,
    Building2,
    Newspaper,
    BarChart3,
    ChevronRight,
    Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
    {
        id: 1,
        title: "E-commerce Premium",
        category: "Vendas Online",
        type: "Web Store",
        icon: ShoppingCart,
        color: "from-emerald-900/40 to-emerald-950/60",
        accent: "#22c55e",
        highlights: ["Carrinho de Compras", "Checkout Otimizado", "Painel Administrativo", "Catálogo de Produtos"],
        desc: "Plataforma completa com checkout otimizado e painel administrativo para lojas online."
    },
    {
        id: 2,
        title: "Sistema Escolar",
        category: "Gestão",
        type: "SaaS",
        icon: GraduationCap,
        color: "from-blue-900/40 to-blue-950/60",
        accent: "#3b82f6",
        highlights: ["Controle de Notas", "Frequência Online", "Chat com Pais", "Calendário Escolar"],
        desc: "Controle de notas, frequências e comunicação integrada entre escola e família."
    },
    {
        id: 3,
        title: "App de Delivery",
        category: "Mobile",
        type: "Progressive Web App",
        icon: Bike,
        color: "from-orange-900/40 to-orange-950/60",
        accent: "#f97316",
        highlights: ["Rastreamento ao Vivo", "Pedido em Tempo Real", "Mapa Interativo", "Avaliações"],
        desc: "Interface rápida e fluida para pedidos com rastreamento de entrega em tempo real."
    },
    {
        id: 4,
        title: "Landing Page Imobiliária",
        category: "Conversão",
        type: "One Page",
        icon: Building2,
        color: "from-purple-900/40 to-purple-950/60",
        accent: "#a855f7",
        highlights: ["Galeria de Imóveis", "Formulário de Lead", "Tour Virtual", "Mapa de Localização"],
        desc: "Design focado em captura de leads e apresentação profissional de empreendimentos."
    },
    {
        id: 5,
        title: "Portal de Notícias",
        category: "Conteúdo",
        type: "CMS Customizado",
        icon: Newspaper,
        color: "from-red-900/40 to-red-950/60",
        accent: "#ef4444",
        highlights: ["Publicação Rápida", "Categorias e Tags", "SEO Automático", "Alto Tráfego"],
        desc: "Sistema escalável para publicação de conteúdo com alta demanda de tráfego."
    },
    {
        id: 6,
        title: "Dashboard Financeiro",
        category: "Business Intelligence",
        type: "Web App",
        icon: BarChart3,
        color: "from-yellow-900/40 to-yellow-950/60",
        accent: "#eab308",
        highlights: ["Gráficos Interativos", "Relatórios PDF", "Dados em Tempo Real", "Multi-usuário"],
        desc: "Visualização de dados complexos em tempo real com geração de relatórios automáticos."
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
                        O que fazemos
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-display text-6xl md:text-8xl font-black uppercase leading-none tracking-tighter mb-8"
                    >
                        Nossas <br /> <span className="text-stroke">Especialidades.</span>
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
                    >
                        <p className="max-w-2xl text-lg text-paper/60 leading-relaxed">
                            Conheça os tipos de projetos que desenvolvemos. Cases reais em breve.
                        </p>
                        <div className="flex items-center gap-2 border border-volt/40 text-volt font-mono text-[10px] uppercase tracking-widest px-4 py-2 whitespace-nowrap">
                            <Clock className="w-3 h-3" />
                            Cases em Breve
                        </div>
                    </motion.div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, idx) => {
                        const Icon = project.icon;
                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.08 }}
                                className="brutal-border p-8 group hover:border-volt/40 transition-all duration-500 flex flex-col gap-6 relative overflow-hidden"
                            >
                                {/* Background gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                {/* Content */}
                                <div className="relative z-10 flex flex-col gap-6 h-full">
                                    {/* Icon + Category */}
                                    <div className="flex items-start justify-between">
                                        <div className="w-14 h-14 brutal-border flex items-center justify-center group-hover:border-volt/30 transition-colors">
                                            <Icon className="w-7 h-7" style={{ color: project.accent }} />
                                        </div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-paper/30 border border-paper/10 px-3 py-1">
                                            {project.type}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-widest text-paper/40 block mb-2">
                                            {project.category}
                                        </span>
                                        <h3 className="font-display text-2xl font-black uppercase leading-none group-hover:text-volt transition-colors">
                                            {project.title}
                                        </h3>
                                    </div>

                                    {/* Description */}
                                    <p className="text-sm text-paper/60 leading-relaxed">{project.desc}</p>

                                    {/* Highlights */}
                                    <ul className="space-y-2 mt-auto">
                                        {project.highlights.map((h, i) => (
                                            <li key={i} className="flex items-center gap-2 text-xs text-paper/50 font-mono uppercase tracking-wide">
                                                <ChevronRight className="w-3 h-3 text-volt flex-shrink-0" />
                                                {h}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Coming soon badge */}
                                    <a
                                        href="https://wa.me/5591984497134"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="volt-btn text-xs py-3 px-6 text-center mt-2"
                                    >
                                        Quero esse tipo de sistema
                                    </a>
                                </div>
                            </motion.div>
                        );
                    })}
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
