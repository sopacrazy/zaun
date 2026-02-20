/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
    ArrowUpRight,
    Code2,
    Rocket,
    Zap,
    ChevronRight,
    Plus,
    Minus,
    Globe,
    Cpu,
    Layers,
    Command
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const WHATSAPP_URL = "https://wa.me/5591984497134";

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-paper/10 bg-ink/80 backdrop-blur-md">
            <div className="max-w-[1800px] mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-volt flex items-center justify-center">
                        <Command className="w-6 h-6 text-ink" />
                    </div>
                    <span className="font-display text-2xl font-black uppercase tracking-tighter">Zaun Digital</span>
                </div>

                <div className="hidden lg:flex items-center gap-12 font-mono text-[11px] uppercase tracking-widest">
                    <a href="#servicos" className="hover:text-volt transition-colors">/ Serviços</a>
                    <a href="#planos" className="hover:text-volt transition-colors">/ Planos</a>
                    <a href="#processo" className="hover:text-volt transition-colors">/ Processo</a>
                    <a href="#faq" className="hover:text-volt transition-colors">/ FAQ</a>
                    <Link to="/portfolio" className="hover:text-volt transition-colors">/ Portfólio</Link>
                </div>

                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="volt-btn text-xs py-3 px-6">
                    Iniciar Projeto
                </a>
            </div>
        </nav>
    );
};

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col lg:flex-row pt-20 border-b border-paper/10">
            {/* Left Side: Massive Typography */}
            <div className="flex-1 p-6 lg:p-12 flex flex-col justify-center border-r border-paper/10 relative overflow-hidden">
                <div className="grid-bg absolute inset-0 opacity-20 -z-10" />

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "circOut" }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <span className="rail-text">Est. 2025</span>
                        <div className="h-[1px] w-12 bg-volt" />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-volt">Artesanato Digital</span>
                    </div>

                    <h1 className="font-display text-[12vw] lg:text-[8vw] leading-[0.85] font-black uppercase tracking-tighter mb-12">
                        Construa <br />
                        <span className="text-stroke">Sistemas</span> <br />
                        Melhores.
                    </h1>

                    <p className="max-w-md text-lg text-paper/60 leading-relaxed mb-12">
                        Transformamos complexidade em simplicidade. De Landing Pages de alta conversão a sistemas empresariais robustos.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a href="#planos" className="volt-btn flex items-center gap-2">
                            Ver Planos <ArrowUpRight className="w-5 h-5" />
                        </a>
                        <Link to="/portfolio" className="brutal-border px-8 py-4 font-black uppercase tracking-tighter hover:bg-paper hover:text-ink transition-colors">
                            Portfólio
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Right Side: Visual / Offer Differentiator */}
            <div className="lg:w-[40%] flex flex-col">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex-1 p-6 lg:p-12 bg-volt text-ink flex flex-col justify-end group cursor-pointer relative overflow-hidden">
                    <motion.div
                        className="absolute top-12 right-12 opacity-20 group-hover:opacity-100 transition-opacity"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                        <Rocket className="w-32 h-32" />
                    </motion.div>

                    <span className="font-mono text-xs uppercase tracking-widest mb-4">Oferta Limitada</span>
                    <h2 className="font-display text-6xl font-black uppercase leading-none mb-6">
                        Landing <br /> Page
                    </h2>
                    <div className="flex items-baseline gap-4 mb-8">
                        <span className="text-xl line-through opacity-40">R$450</span>
                        <span className="text-7xl font-black">R$99</span>
                    </div>
                    <p className="font-bold uppercase tracking-tighter flex items-center gap-2">
                        Começar Agora <ChevronRight className="w-5 h-5" />
                    </p>
                </a>

                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex-1 p-6 lg:p-12 border-t border-paper/10 flex flex-col justify-end group cursor-pointer hover:bg-paper/5 transition-colors">
                    <Code2 className="w-12 h-12 text-volt mb-8" />
                    <span className="font-mono text-xs uppercase tracking-widest mb-4">Empresarial</span>
                    <h2 className="font-display text-5xl font-black uppercase leading-none mb-6">
                        Sistemas <br /> Customizados
                    </h2>
                    <p className="font-bold uppercase tracking-tighter flex items-center gap-2 text-volt">
                        Solicitar Orçamento <ChevronRight className="w-5 h-5" />
                    </p>
                </a>
            </div>
        </section>
    );
};

const ServicesGrid = () => {
    const services = [
        { title: "Landing Pages", icon: <Globe />, price: "R$99", desc: "Páginas de alta conversão para lançamentos e produtos." },
        { title: "Desenvolvimento SaaS", icon: <Layers />, price: "Orçamento", desc: "Sistemas em nuvem escaláveis e seguros." },
        { title: "Ferramentas Internas", icon: <Cpu />, price: "Orçamento", desc: "Automação de processos e dashboards internos." },
        { title: "Integração de API", icon: <Zap />, price: "Orçamento", desc: "Conectamos seu negócio às melhores ferramentas." },
    ];

    return (
        <section id="servicos" className="border-b border-paper/10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {services.map((s, i) => (
                    <a key={i} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="p-12 border-r border-b lg:border-b-0 border-paper/10 group hover:bg-volt hover:text-ink transition-all duration-500">
                        <div className="w-12 h-12 brutal-border flex items-center justify-center mb-12 group-hover:border-ink/20">
                            {React.cloneElement(s.icon as React.ReactElement, { className: "w-6 h-6" })}
                        </div>
                        <h3 className="font-display text-3xl font-black uppercase mb-4 leading-none">{s.title}</h3>
                        <p className="text-sm opacity-60 mb-8 group-hover:opacity-100">{s.desc}</p>
                        <div className="font-mono text-xs uppercase tracking-widest font-bold">
                            A partir de <span className="text-volt group-hover:text-ink">{s.price}</span>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

const Process = () => {
    const steps = [
        { title: "Descoberta", desc: "Analisamos sua necessidade e definimos o escopo técnico." },
        { number: "01" },
        { title: "Design", desc: "Criamos a interface focada em UX e conversão." },
        { number: "02" },
        { title: "Desenvolvimento", desc: "Codificamos com as tecnologias mais modernas do mercado." },
        { number: "03" },
        { title: "Lançamento", desc: "Seu sistema no ar, pronto para escalar seu negócio." },
        { number: "04" },
    ];

    return (
        <section id="processo" className="border-b border-paper/10">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-12 lg:p-24 border-r border-paper/10 flex flex-col justify-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-volt mb-8">Nosso Fluxo</span>
                    <h2 className="font-display text-7xl lg:text-9xl font-black uppercase leading-[0.85] tracking-tighter">
                        O <br /> Processo.
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2">
                    {steps.map((s, i) => (
                        <div key={i} className={`p-12 border-b border-r border-paper/10 flex flex-col justify-between min-h-[300px] ${i % 2 === 0 ? 'bg-paper/5' : ''}`}>
                            {s.number ? (
                                <span className="font-display text-8xl font-black opacity-10">{s.number}</span>
                            ) : (
                                <>
                                    <h4 className="font-display text-2xl font-black uppercase mb-4">{s.title}</h4>
                                    <p className="text-sm opacity-60 leading-relaxed">{s.desc}</p>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Pricing = () => {
    const plans = [
        {
            name: "Essencial",
            price: "30",
            desc: "Ideal para ajustes rápidos e manutenção básica.",
            features: ["Ajustes de Texto/Cores", "Troca de Imagens", "Suporte via Email", "Até 1h de Alterações"]
        },
        {
            name: "Plus",
            price: "90",
            desc: "Focado em evolução constante do seu site.",
            features: ["Novas Seções Simples", "Otimização de Performance", "Suporte via WhatsApp", "Até 4h de Alterações"]
        },
        {
            name: "Pro",
            price: "120",
            desc: "Para quem precisa de suporte total e prioridade.",
            features: ["Integrações de API", "Consultoria Técnica", "Suporte Prioritário", "Até 8h de Alterações"]
        }
    ];

    return (
        <section id="planos" className="border-b border-paper/10 py-24">
            <div className="max-w-[1800px] mx-auto px-6">
                <div className="text-center mb-24">
                    <span className="font-mono text-xs uppercase tracking-widest text-volt mb-4 block">Manutenção & Suporte</span>
                    <h2 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8">
                        Planos de <br /> <span className="text-stroke">Evolução.</span>
                    </h2>
                    <p className="max-w-xl mx-auto text-paper/60 leading-relaxed">
                        Estes planos são <span className="text-volt font-bold">opcionais</span> e destinados à evolução do seu sistema após a entrega inicial.
                        Garantimos que você tenha suporte contínuo para crescer, sem obrigatoriedade.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((p, i) => (
                        <div key={i} className="brutal-border p-12 hover:bg-paper/5 transition-colors flex flex-col justify-between group">
                            <div>
                                <h3 className="font-display text-3xl font-black uppercase mb-4">{p.name}</h3>
                                <p className="text-sm text-paper/60 mb-8 leading-relaxed">{p.desc}</p>
                                <div className="flex items-baseline gap-2 mb-12">
                                    <span className="text-volt font-mono text-xl">R$</span>
                                    <span className="text-7xl font-black">{p.price}</span>
                                    <span className="text-paper/40 font-mono text-xs uppercase">/mês</span>
                                </div>
                                <ul className="space-y-4 mb-12">
                                    {p.features.map((f, fi) => (
                                        <li key={fi} className="flex items-center gap-3 text-sm opacity-80 group-hover:text-volt transition-colors">
                                            <ChevronRight className="w-4 h-4 text-volt" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="volt-btn text-center block w-full py-4">
                                Assinar Agora
                            </a>
                        </div>
                    ))}
                </div>
                <p className="text-center mt-12 text-xs font-mono uppercase tracking-widest opacity-30">
                    * O valor pode variar de acordo com a complexidade técnica extra.
                </p>
            </div>
        </section>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        { q: "Por que o valor de R$99?", a: "É uma oferta estratégica para pequenos negócios começarem sua jornada digital com qualidade profissional." },
        { q: "Quanto tempo leva um sistema customizado?", a: "Depende da complexidade, mas projetos MVP costumam levar de 2 a 4 semanas." },
        { q: "Terei suporte após a entrega?", a: "Sim, todos os projetos incluem 30 dias de suporte técnico e garantia de funcionamento." },
        { q: "Quais tecnologias vocês usam?", a: "Trabalhamos com React, Node.js, TypeScript e as melhores soluções de infraestrutura em nuvem." },
    ];

    return (
        <section id="faq" className="border-b border-paper/10">
            <div className="max-w-4xl mx-auto py-24 px-6">
                <h2 className="font-display text-5xl font-black uppercase mb-16 text-center">Perguntas Frequentes</h2>
                <div className="space-y-4">
                    {faqs.map((f, i) => (
                        <div key={i} className="brutal-border overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full p-8 flex items-center justify-between text-left group hover:bg-paper/5 transition-colors"
                            >
                                <span className="font-display text-xl font-black uppercase">{f.q}</span>
                                {openIndex === i ? <Minus className="w-6 h-6 text-volt" /> : <Plus className="w-6 h-6" />}
                            </button>
                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="px-8 pb-8 text-paper/60 leading-relaxed"
                                    >
                                        {f.a}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="p-12 lg:p-24">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-24">
                <div className="max-w-xl">
                    <h2 className="font-display text-6xl lg:text-8xl font-black uppercase leading-[0.85] tracking-tighter mb-12">
                        Pronto para <br /> <span className="text-volt">Evoluir?</span>
                    </h2>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="volt-btn text-2xl py-6 px-12 inline-block">
                        Vamos Conversar
                    </a>
                </div>

                <div className="grid grid-cols-2 gap-24 font-mono text-[11px] uppercase tracking-widest">
                    <div className="space-y-4">
                        <p className="opacity-30 mb-8">Social</p>
                        <a href="#" className="block hover:text-volt">Instagram</a>
                        <a href="#" className="block hover:text-volt">LinkedIn</a>
                        <a href="#" className="block hover:text-volt">Twitter</a>
                    </div>
                    <div className="space-y-4">
                        <p className="opacity-30 mb-8">Contato</p>
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-volt">WhatsApp</a>
                        <p>91 98449-7134</p>
                    </div>
                </div>
            </div>

            <div className="pt-12 border-t border-paper/10 flex flex-col md:flex-row justify-between items-center gap-6 font-mono text-[10px] uppercase tracking-widest opacity-30">
                <p>© 2025 Zaun Digital - Todos os Direitos Reservados</p>
                <div className="flex gap-12">
                    <a href="#">Política de Privacidade</a>
                    <a href="#">Termos de Serviço</a>
                </div>
            </div>
        </footer>
    );
};

export default function Home() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                <Hero />
                <ServicesGrid />
                <Pricing />
                <Process />
                <FAQ />
            </main>
            <Footer />
        </div>
    );
}
