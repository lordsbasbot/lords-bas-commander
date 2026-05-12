import { useState, useEffect } from "react";
import { 
  Shield, 
  Sword, 
  Settings, 
  Database,
  Activity, 
  Terminal, 
  Users, 
  Zap, 
  Search,
  Power,
  Bell,
  Cpu,
  CheckCircle,
  Award,
  LogIn,
  MessageSquare,
  Copy,
  Trophy,
  Hammer,
  Target,
  ShieldAlert,
  Bird,
  Flame,
  Flag,
  Castle,
  Sparkles,
  Swords,
  Scroll,
  Gift,
  Snowflake,
  Circle,
  Ticket,
  MoreHorizontal,
  Square,
  Package,
  Dices,
  RefreshCw,
  LogOut,
  ClipboardList,
  Send
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { initialBotSettings } from "./initialSettings";

type Category = "Início" | "Geral" | "Coleta" | "Eventos" | "Caça" | "Escudo" | "Exército" | "Pesquisa" | "Construção" | "Heróis" | "Familiares";

export default function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [activeTab, setActiveTab] = useState<Category>("Início");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settings, setSettings] = useState(initialBotSettings);
  const [syncing, setSyncing] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [backupSuccess, setBackupSuccess] = useState(false);
  const [toasts, setToasts] = useState<{ id: number, message: string, type: "success" | "error" | "info" }[]>([]);

  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("lords_bas_config");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        
        // Deep merge top-level sections to preserve new fields added in updates
        const merged = {
          ...initialBotSettings,
          ...parsed,
          miscSettings: { ...initialBotSettings.miscSettings, ...(parsed.miscSettings || {}) },
          speedupSettings: { ...initialBotSettings.speedupSettings, ...(parsed.speedupSettings || {}) },
          mazeSettings: { ...initialBotSettings.mazeSettings, ...(parsed.mazeSettings || {}) },
          magnateSettings: { ...initialBotSettings.magnateSettings, ...(parsed.magnateSettings || {}) },
          eventSettings: { ...initialBotSettings.eventSettings, ...(parsed.eventSettings || {}) },
          gatherSettings: { ...initialBotSettings.gatherSettings, ...(parsed.gatherSettings || {}) },
          rallySettings: { ...initialBotSettings.rallySettings, ...(parsed.rallySettings || {}) },
          monsterSettings: { ...initialBotSettings.monsterSettings, ...(parsed.monsterSettings || {}) },
          protectionSettings: { ...initialBotSettings.protectionSettings, ...(parsed.protectionSettings || {}) },
          troopSettings: { 
            ...initialBotSettings.troopSettings, 
            ...(parsed.troopSettings || {}),
            categories: { ...initialBotSettings.troopSettings.categories, ...(parsed.troopSettings?.categories || {}) }
          },
          researchSettings: { 
            ...initialBotSettings.researchSettings, 
            ...(parsed.researchSettings || {}),
            categories: { ...initialBotSettings.researchSettings.categories, ...(parsed.researchSettings?.categories || {}) }
          },
          buildSettingsNew: { 
            ...initialBotSettings.buildSettingsNew, 
            ...(parsed.buildSettingsNew || {}),
            categories: { ...initialBotSettings.buildSettingsNew.categories, ...(parsed.buildSettingsNew?.categories || {}) }
          },
          heroSettings: { ...initialBotSettings.heroSettings, ...(parsed.heroSettings || {}) },
          familiarSettings: { ...initialBotSettings.familiarSettings, ...(parsed.familiarSettings || {}) }
        };

        setSettings(merged);
        if (merged.castleName) {
          setIsConnected(true);
        }
      } catch (e) {
        console.error("Erro ao carregar");
      }
    }
  }, []);

  // Save changes locally
  const syncSettings = (newSettings: typeof initialBotSettings) => {
    localStorage.setItem("lords_bas_config", JSON.stringify(newSettings));
    setSyncing(true);
    setTimeout(() => setSyncing(false), 800);
  };

  const toggleSetting = (section: string, key: string) => {
    setSettings(prev => {
      const next = {
        ...prev,
        [section]: {
          ...prev[section as keyof typeof prev],
          [key]: !prev[section as keyof typeof prev][key as keyof (typeof prev)[keyof typeof prev]]
        }
      };
      syncSettings(next);
      return next;
    });
  };

  const generateConfigSummary = () => {
    const s = settings;
    const summary = `
🛡️ *CONFIGURAÇÃO LORDS BAS*
⚙️ Status: ${isActive ? "🟢 ATIVADO" : "🔴 DESATIVADO"}
👤 Castelo: ${s.castleName || "Não informado"}
📅 Data: ${new Date().toLocaleDateString()}

📍 *GERAL*
- Abrir Baús: ${s.miscSettings.autoOpenChests ? "SIM" : "NÃO"}
- Tesouro Gemas: ${s.miscSettings.autoTreasureTrove ? "SIM" : "NÃO"}
- Cx Misteriosa: ${s.miscSettings.autoMysteryBox ? "SIM" : "NÃO"}
- Missões Território: ${s.miscSettings.autoTerritoryQuest ? "SIM" : "NÃO"}
- Missões Guilda: ${s.miscSettings.autoGuildQuest ? "SIM" : "NÃO"}
- Missões ADM: ${s.miscSettings.autoAdminQuest ? "SIM" : "NÃO"}
- Presentes Login: ${s.miscSettings.autoLoginGifts ? "SIM" : "NÃO"}
- Labirinto Grátis: ${s.mazeSettings.freeOnly ? "SIM" : "NÃO"}
- Magnata Grátis: ${s.magnateSettings.freeOnly ? "SIM" : "NÃO"}
- Enviar Ajuda: ${s.miscSettings.sendGuildHelp ? "SIM" : "NÃO"}
- Pedir Ajuda: ${s.miscSettings.requestGuildHelp ? "SIM" : "NÃO"}
- Coletar Presentes: ${s.miscSettings.autoGifts ? "SIM" : "NÃO"}
- Entrar Ninhos: ${s.rallySettings.joinRallies ? "SIM" : "NÃO"}
- Baú Artefatos: ${s.miscSettings.autoArtifactChests ? "SIM" : "NÃO"}

📍 *PROTEÇÃO*
- Escudo Automático: ${s.protectionSettings.alwaysOpenShield ? "SIM" : "NÃO"}
- Escudo em Ataque: ${s.protectionSettings.shieldWhenAttacked ? "SIM" : "NÃO"}
- Escudo em Rally: ${s.protectionSettings.shieldWhenRallied ? "SIM" : "NÃO"}
- Puxar Coleta: ${s.protectionSettings.recallGatherTroopsWhenUnderAttack ? "SIM" : "NÃO"}

📍 *COLETA*
- Ativa: ${s.gatherSettings.gatherResources ? "SIM" : "NÃO"}
- Comida: ${s.gatherSettings.typesToGather[0] ? "SIM" : "NÃO"}
- Madeira: ${s.gatherSettings.typesToGather[1] ? "SIM" : "NÃO"}
- Pedra: ${s.gatherSettings.typesToGather[2] ? "SIM" : "NÃO"}
- Minério: ${s.gatherSettings.typesToGather[3] ? "SIM" : "NÃO"}
- Ouro: ${s.gatherSettings.typesToGather[4] ? "SIM" : "NÃO"}
- Gemas: ${s.gatherSettings.typesToGather[5] ? "SIM" : "NÃO"}
- Níveis: ${s.gatherSettings.levelsToGather?.map((v, i) => v ? i + 1 : null).filter(Boolean).join(", ") || "Nenhum"}

📍 *CAÇA MONSTROS*
- Auto Caça: ${s.monsterSettings.autoHunting ? "SIM" : "NÃO"}

📍 *EVENTOS*
- Festival das Guildas: ${s.eventSettings.guildFestival ? "SIM" : "NÃO"}
- Comissões Geladas: ${s.eventSettings.frostyCommissions ? "SIM" : "NÃO"}
- Pinball: ${s.eventSettings.pinball ? "SIM" : "NÃO"}
- Loteria: ${s.eventSettings.lottery ? "SIM" : "NÃO"}
- Fogos Artifícios: ${s.eventSettings.fireworks ? "SIM" : "NÃO"}
- Outros: ${s.eventSettings.others ? "SIM" : "NÃO"}
 
📍 *CONSTRUÇÃO*
- Auto Construir: ${s.buildSettingsNew.autoBuild ? "SIM" : "NÃO"}
- Auto Upgrade: ${s.buildSettingsNew.autoUpgrade ? "SIM" : "NÃO"}
- Categorias: ${Object.entries(s.buildSettingsNew.categories).filter(([_, v]) => v).map(([k, _]) => k.charAt(0).toUpperCase() + k.slice(1)).join(", ") || "Nenhuma"}
 
📍 *HERÓIS*
- Auto Estágio: ${s.heroSettings.autoStage ? "SIM" : "NÃO"}
- Varredura: ${s.heroSettings.sweepStages ? "SIM" : "NÃO"}
- Usar Vigor: ${s.heroSettings.useStamina ? "SIM" : "NÃO"}
- Auto Contratar: ${s.heroSettings.autoHireHeroes ? "SIM" : "NÃO"}
- Ataque Coliseu: ${s.heroSettings.autoColosseum ? "SIM" : "NÃO"}
- Lista de Evolução: ${s.heroSettings.heroList || "Nenhuma"}

📍 *FAMILIARES*
- Auto Pactos: ${s.familiarSettings.autoPact ? "SIM" : "NÃO"}
- Pactos 2A/2B/3/4: ${[s.familiarSettings.pact2A ? "2A" : null, s.familiarSettings.pact2B ? "2B" : null, s.familiarSettings.pact3 ? "3" : null, s.familiarSettings.pact4 ? "4" : null].filter(Boolean).join(", ") || "Nenhum"}
- Treinar: ${s.familiarSettings.autoTrain ? "SIM" : "NÃO"}
- Despertar: ${s.familiarSettings.autoAwaken ? "SIM" : "NÃO"}
- Lista de Evolução: ${s.familiarSettings.familiarList || "Nenhuma"}

---
*_Enviado via Painel Commander Lords._*`;
    return summary.trim();
  };

  const sendToWhatsApp = () => {
    const text = encodeURIComponent(generateConfigSummary());
    const phone = "557388226235";
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
    addLog("[SISTEMA] Redirecionando para o WhatsApp...");
  };

  const copyToClipboard = () => {
    const text = generateConfigSummary();
    navigator.clipboard.writeText(text);
    addToast("Copiado para a área de transferência!");
    addLog("[SISTEMA] Configurações copiadas para a área de transferência.");
  };

  const createManualBackup = () => {
    try {
      localStorage.setItem("lords_bas_config_backup", JSON.stringify(settings));
      setShowBackupModal(false);
      setBackupSuccess(true);
      addToast("Backup manual criado com sucesso!");
      addLog("[SISTEMA] Backup manual criado com sucesso.");
      setTimeout(() => setBackupSuccess(false), 3000);
    } catch (e) {
      addToast("Erro ao criar backup.", "error");
      addLog("[SISTEMA] Erro ao criar backup.");
    }
  };

  const restoreManualBackup = () => {
    const saved = localStorage.getItem("lords_bas_config_backup");
    if (!saved) {
      addToast("Nenhum backup encontrado localmente.", "error");
      return;
    }
    try {
      const parsed = JSON.parse(saved);
      setSettings(parsed);
      syncSettings(parsed);
      setShowRestoreModal(false);
      addToast("Backup restaurado com sucesso!");
      addLog("[SISTEMA] Backup manual restaurado.");
    } catch (e) {
      addToast("Erro ao processar arquivo de backup.", "error");
    }
  };

  const factoryReset = () => {
    setSettings(initialBotSettings);
    localStorage.removeItem("lords_bas_config");
    setShowResetModal(false);
    setIsConnected(false);
    addToast("Configurações resetadas com sucesso.", "info");
    addLog("[SISTEMA] Reset de fábrica executado.");
  };

  const [logs, setLogs] = useState<string[]>([
    "Dashboard pronto. Aguardando conexão do bot...",
  ]);
  const [status, setStatus] = useState<"Online" | "Offline" | "Standby">("Online");
  const [isActive, setIsActive] = useState(true);
  const [stats, setStats] = useState({ 
    nome: "Bas BRASIL (MIX T5 T4)",
    igg: "906791635",
    level: "60 (Max)",
    vip: "15",
    vigor: "63 / 190",
    energia: "39.033 / 49.220 (79,30%)",
    rss: "8.4M",
    monsters: 14 
  });
  const [currentAction, setCurrentAction] = useState("Coleta Ativa em basbanco");

  const addLog = (msg: string) => {
    setLogs(prev => [msg, ...prev.slice(0, 49)]);
  };

  useEffect(() => {
    addLog("Comando Local pronto para uso.");
  }, []);

  const sidebarItems = [
    { id: "Início" as Category, icon: LogIn, label: "Página Inicial" },
    { id: "Geral" as Category, icon: Settings, label: "Geral" },
    { id: "Coleta" as Category, icon: Zap, label: "Coleta" },
    { id: "Eventos" as Category, icon: Trophy, label: "Eventos" },
    { id: "Caça" as Category, icon: Sword, label: "Caça Monstros" },
    { id: "Escudo" as Category, icon: Shield, label: "Proteção" },
    { id: "Exército" as Category, icon: Users, label: "Tropas" },
    { id: "Pesquisa" as Category, icon: Search, label: "Pesquisas" },
    { id: "Construção" as Category, icon: Hammer, label: "Construção" },
    { id: "Heróis" as Category, icon: Users, label: "Heróis" },
    { id: "Familiares" as Category, icon: Bird, label: "Familiares" },
  ];

  const Menu = ({ className }: { className?: string }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
    </svg>
  );

  const getStatusColor = (s: string) => {
    switch (s) {
      case "Online": return "bg-[#00008B]"; // Connect color from settings
      case "Offline": return "bg-[#FF0000]"; // Disconnect color
      case "Shield": return "bg-[#008000]"; // Shield color
      default: return "bg-[#FF8C00]"; // noShield color
    }
  };

  if (!isConnected) {
    return (
      <div className="h-screen bg-[#050505] overflow-hidden relative flex flex-col items-center justify-center p-6 text-center">
        {/* Background Overlay */}
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1519074063912-7215f0388d75?q=80&w=2574&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center w-full max-w-md">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-32 h-32 mb-8"
          >
            <Sword className="w-full h-full text-orange-500 drop-shadow-[0_0_20px_rgba(217,119,6,0.5)]" />
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-10"
          >
            <h1 className="text-5xl font-black tracking-tighter lords-gold-gradient font-display uppercase italic leading-none drop-shadow-2xl">
              LORDS BAS
            </h1>
            <p className="text-base font-black text-[#d97706] font-mono tracking-[0.4em] mt-2 drop-shadow-lg uppercase text-center">
              COMMANDER
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="w-full space-y-4"
          >
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black tracking-widest text-zinc-500 block text-left ml-1">Nome do seu Castelo</label>
              <input 
                type="text"
                placeholder="Ex: BAS Magnata"
                value={settings.castleName}
                onChange={(e) => setSettings(prev => ({ ...prev, castleName: e.target.value }))}
                className="w-full bg-white/5 border border-zinc-800 rounded px-4 py-4 text-orange-500 focus:border-orange-500 outline-none transition-all font-display text-lg italic font-bold"
              />
            </div>
            
            <button 
              onClick={() => {
                if (!settings.castleName.trim()) {
                  addLog("Erro: Digite o nome do castelo.");
                  return;
                }
                syncSettings(settings);
                setIsConnected(true);
                addLog(`[SISTEMA] Comandante ${settings.castleName} conectado.`);
              }}
              className="group relative w-full overflow-hidden bg-gradient-to-b from-[#d97706] to-[#78350f] text-white px-10 py-5 rounded-sm font-black uppercase tracking-[0.2em] text-sm shadow-[0_4px_0_#451a03] active:shadow-none active:translate-y-1 transition-all hover:brightness-110 flex items-center justify-center gap-3"
            >
              <LogIn className="w-5 h-5" />
              CONECTAR AO PAINEL
            </button>
            <div className="text-zinc-600 text-[10px] uppercase tracking-widest font-bold mt-4">
              DADOS SALVOS LOCALMENTE
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#020202] text-[#E4E3E0] font-sans selection:bg-orange-600 selection:text-white">
      {/* Sidebar - Responsive */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#0a0a0a] border-r border-[#d97706]/10 flex flex-col transition-transform duration-300 transform lg:relative lg:translate-x-0 pt-6 shrink-0 shrink-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Close button for mobile inside sidebar header if needed, but we used overlay */}
        <div className="lg:hidden absolute top-4 right-4 z-20">
           <button 
             onClick={() => setMobileMenuOpen(false)}
             className="p-2 text-zinc-500 hover:text-white"
           >
             <LogOut className="w-5 h-5 rotate-180" />
           </button>
        </div>
        {/* Subtle texture background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <div className="px-6 mb-10 flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 lords-border rounded flex items-center justify-center shadow-lg transform rotate-3">
            <Sword className="text-orange-500 w-6 h-6 -rotate-3" />
          </div>
          <div>
            <h1 className="text-xl font-black lords-gold-gradient font-display italic leading-none">LORDS BAS</h1>
            <p className="text-[9px] text-[#d97706] font-mono font-black uppercase tracking-[0.3em] mt-1 drop-shadow">COMMANDER</p>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar relative z-10">
          {sidebarItems.map((item) => (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-all duration-300 group relative overflow-hidden ${
                activeTab === item.id 
                  ? "bg-gradient-to-r from-orange-950/40 to-transparent text-orange-400 border-l-2 border-orange-500 pl-5" 
                  : "text-zinc-500 hover:text-zinc-200 hover:bg-white/5"
              }`}
            >
              {activeTab === item.id && (
                <motion.div 
                  layoutId="active-indicator"
                  className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent pointer-events-none"
                />
              )}
              <item.icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${activeTab === item.id ? 'text-orange-500' : 'text-inherit'}`} />
              <span className={`text-xs font-black uppercase tracking-widest font-display transition-colors ${activeTab === item.id ? 'text-orange-400' : ''}`}>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#d97706]/10 space-y-3 relative z-10 bg-[#0a0a0a]">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ring-4 ring-black shadow-[0_0_8px_rgba(0,0,0,0.5)] ${getStatusColor(status === "Online" ? "Online" : "Offline")} ${status === "Online" ? "animate-pulse ring-blue-500/20" : "ring-red-500/20"}`} />
              <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500">{status}</span>
            </div>
            <div className="text-[9px] font-mono text-zinc-700">v3.5.2-BAS</div>
          </div>
          
          <button 
            id="power-button"
            onClick={() => {
              const newActive = !isActive;
              setIsActive(newActive);
              setStatus(newActive ? "Online" : "Offline");
              addLog(`[SISTEMA] Plano de ação definido para: ${newActive ? 'INICIAR' : 'PARAR'}`);
            }}
            className={`w-full h-12 rounded-lg border transition-all active:scale-[0.98] shadow-lg flex items-center justify-center gap-3 ${
              isActive 
                ? "border-orange-500 bg-orange-500/10 text-orange-400 shadow-orange-500/10" 
                : "border-zinc-800 bg-zinc-900 text-zinc-500"
            }`}
          >
            <Power className={`w-4 h-4 ${isActive ? "text-orange-500 animate-pulse" : ""}`} />
            <span className="text-xs uppercase font-black tracking-[0.2em]">
              {isActive ? "Sistema: Ativado" : "Sistema: Desativado"}
            </span>
          </button>
          
          <button 
            id="whatsapp-button"
            onClick={sendToWhatsApp}
            className="w-full py-2.5 rounded bg-green-600 hover:bg-green-500 text-white flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="text-[10px] uppercase font-black tracking-[0.1em]">Enviar p/ WhatsApp</span>
          </button>

          <button 
            id="logout-button"
            onClick={() => {
              setIsConnected(false);
              setSettings(prev => ({ ...prev, castleName: "" }));
              localStorage.removeItem("lords_bas_config");
            }}
            className="w-full py-1 rounded text-zinc-700 hover:text-zinc-500 transition-all"
          >
            <span className="text-[8px] uppercase font-black tracking-[0.1em]">Trocar Castelo</span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden w-full relative">
        {/* Header */}
        <header className="h-16 lg:h-20 border-b border-[#d97706]/10 px-4 lg:px-8 flex items-center justify-between bg-[#0a0a0a]/90 backdrop-blur-xl z-30 shadow-lg sticky top-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-orange-500 hover:bg-orange-500/10 rounded-lg transition-colors border border-orange-500/20"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden sm:flex items-center gap-4">
              <div className="bg-orange-500/5 px-3 py-1 rounded-sm border border-orange-500/10">
                <h2 className="text-[9px] font-black uppercase tracking-[0.2em] text-orange-500/60">SISTEMA_VIRTUAL / {activeTab}</h2>
              </div>
            </div>
            {/* Mobile Title */}
            <div className="sm:hidden flex flex-col">
              <h2 className="text-sm font-black lords-gold-gradient font-display italic leading-none">{activeTab}</h2>
              <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">{settings.castleName || "BAS_BOT"}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 lg:gap-6">
            <div className="hidden md:flex items-center gap-4 bg-orange-500/5 px-4 py-2 rounded border border-orange-500/10">
               <div className="flex flex-col items-end">
                  <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest leading-none mb-1">envie seu comandos aqui</span>
                  <div className="flex flex-col items-end">
                     <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">Castelo Ativo</span>
                     <span className="text-sm font-black text-zinc-100 uppercase italic tracking-tighter lords-gold-gradient">{settings.castleName || "NÃO CONFIGURADO"}</span>
                  </div>
               </div>
               <div className="w-[1px] h-8 bg-orange-500/20 mx-2" />
               <button 
                  onClick={sendToWhatsApp}
                  className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-sm font-black uppercase text-[10px] tracking-widest transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(22,163,74,0.3)]"
                >
                  <MessageSquare className="w-3 h-3" />
                  Enviar WhatsApp
                </button>
            </div>
            {/* Quick Actions (Mobile) */}
             <button 
                onClick={sendToWhatsApp}
                className="md:hidden p-2.5 bg-green-600 rounded-lg text-white shadow-lg shadow-green-600/20 active:scale-95 transition-transform"
             >
                <MessageSquare className="w-5 h-5" />
             </button>
            <button id="notif-bell" className="hidden sm:flex p-2.5 hover:bg-orange-500/10 rounded border border-[#d97706]/10 transition-all relative group shadow-inner">
              <Bell className="w-4 h-4 text-zinc-400 group-hover:text-orange-500 transition-colors" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-orange-600 rounded-full border-2 border-[#0a0a0a] shadow-[0_0_8px_rgba(234,88,12,0.6)]" />
            </button>
          </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto lg:p-8 bg-[#020202] custom-scrollbar relative">
          {/* Subtle logo background */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none scale-150">
            <Sword className="w-96 h-96 text-orange-500" />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="max-w-6xl mx-auto"
            >
              {activeTab === "Início" && (
                <div className="space-y-12">
                   {/* Banner de Serviço */}
                   <div className="relative overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-br from-[#111] via-[#050505] to-[#111] p-1 shadow-[0_0_50px_rgba(217,119,6,0.1)] group">
                      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519074063912-7215f0388d75?q=80&w=2574&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay group-hover:opacity-20 transition-opacity duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
                      
                      <div className="relative z-10 p-8 lg:p-10 flex flex-col lg:flex-row gap-8 items-center">
                         <div className="flex-1 space-y-5 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-orange-500/10 border border-orange-500/20">
                               <Award className="w-4 h-4 text-orange-500 animate-pulse" />
                               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">Oficial Guilda BAS BRASIL</span>
                            </div>
                            <h3 className="text-4xl lg:text-5xl font-black lords-gold-gradient font-display italic leading-none drop-shadow-2xl">
                               DESTAQUE SEU CASTELO
                            </h3>
                            <p className="text-zinc-400 font-mono text-xs leading-relaxed max-w-xl">
                               Garanta a evolução máxima com o bot oficial. Automação completa de coleta, construção, pesquisas, heróis e familiares. Proteção 24h e gestão inteligente de recursos.
                            </p>
                            
                            <div className="flex flex-wrap gap-3 pt-2 justify-center lg:justify-start">
                               {[
                                 { label: "Coleta Auto", icon: Zap },
                                 { label: "Escudo 24/7", icon: Shield },
                                 { label: "Construção", icon: Hammer },
                                 { label: "Elite/Heróis", icon: Users },
                                 { label: "Familiares", icon: Bird },
                                 { label: "Eventos", icon: Trophy }
                               ].map((feat, i) => (
                                 <div key={i} className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-black/60 border border-orange-500/10 hover:border-orange-500/40 transition-colors">
                                    <feat.icon className="w-3.5 h-3.5 text-orange-500/60" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">{feat.label}</span>
                                 </div>
                               ))}
                            </div>
                         </div>
                         
                         <div className="w-full lg:w-64 space-y-4">
                            <div className="bg-[#050505] p-5 rounded-xl border-2 border-orange-500/20 shadow-2xl relative overflow-hidden group/price">
                               <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/5 rotate-45 translate-x-10 -translate-y-10" />
                               <p className="text-[9px] font-black font-mono text-orange-500/60 uppercase tracking-widest mb-3">Investimento Trimestral</p>
                               <div className="flex items-baseline gap-2">
                                  <span className="text-4xl font-black text-white font-display">R$ 45</span>
                                  <span className="text-xs text-zinc-500 font-mono italic">/ 3 meses</span>
                               </div>
                               <div className="mt-3 pt-3 border-t border-orange-500/10">
                                  <p className="text-[12px] font-black text-zinc-300">Apenas <span className="text-orange-500 text-lg">R$ 15</span> <span className="text-[10px] text-zinc-500 font-black uppercase tracking-tighter">Mensais</span></p>
                               </div>
                               <div className="mt-5">
                                  <button 
                                    onClick={() => {
                                      const text = encodeURIComponent(`Olá! Gostaria de contratar o bot Lords BAS (Plano Trimestral R$ 45).`);
                                      window.open(`https://wa.me/557388226235?text=${text}`, "_blank");
                                    }}
                                    className="w-full py-3.5 rounded bg-gradient-to-b from-orange-500 to-orange-700 text-white font-black uppercase text-[10px] tracking-[0.2em] shadow-[0_4px_0_#78350f] active:shadow-none active:translate-y-1 transition-all hover:brightness-110"
                                  >
                                     CONTRATAR AGORA
                                  </button>
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>

                   {/* Guia de Uso (Tutorial) */}
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        { 
                          step: "01", 
                          title: "Configure", 
                          desc: "Navegue pelas abas (Coleta, Caça, Heróis...) e ative as funções que deseja que o bot execute no seu castelo.",
                          icon: Settings
                        },
                        { 
                          step: "02", 
                          title: "Revise", 
                          desc: "Confira se os nomes de heróis e familiares que você deseja evoluir foram digitados corretamente nas listas.",
                          icon: ClipboardList
                        },
                        { 
                          step: "03", 
                          title: "Envie ao ADM", 
                          desc: "Clique no botão flutuante verde (Enviar Configurações) para mandar seu resumo configurado via WhatsApp.",
                          icon: Send
                        }
                      ].map((item, idx) => (
                        <div key={idx} className="bg-[#050505] border border-orange-500/10 p-6 rounded-lg relative overflow-hidden group hover:border-orange-500/30 transition-all">
                           <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                              <item.icon className="w-24 h-24 text-orange-500" />
                           </div>
                           <span className="text-[32px] font-black text-orange-500/10 font-display italic leading-none absolute top-4 right-6">{item.step}</span>
                           <div className="relative z-10">
                              <div className="w-10 h-10 rounded bg-orange-500/5 flex items-center justify-center mb-4 border border-orange-500/20">
                                 <item.icon className="w-5 h-5 text-orange-500" />
                              </div>
                              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-200 mb-2">{item.title}</h4>
                              <p className="text-[10px] font-mono text-zinc-500 leading-relaxed italic">{item.desc}</p>
                           </div>
                        </div>
                      ))}
                   </div>

                   {/* Dúvidas e Questionário */}
                   <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-8 lg:p-10 relative overflow-hidden text-center lg:text-left">
                      <div className="absolute top-0 right-0 p-8 opacity-5">
                         <MessageSquare className="w-24 h-24 text-orange-500" />
                      </div>
                      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
                         <div className="lg:col-span-2">
                            <h4 className="text-2xl font-black lords-gold-gradient font-display uppercase italic leading-none mb-3">
                               DÚVIDAS SOBRE O BOT?
                            </h4>
                            <p className="text-zinc-500 text-xs font-mono leading-relaxed max-w-md mx-auto lg:mx-0">
                               Digite sua pergunta abaixo. Nossa equipe responderá diretamente no seu WhatsApp para tirar todas as suas dúvidas.
                            </p>
                         </div>
                         
                         <div className="lg:col-span-3 space-y-4">
                            <textarea 
                              id="user-question"
                              placeholder="Digite sua dúvida aqui..."
                              className="w-full h-24 bg-black border border-zinc-800 rounded-lg p-4 text-xs font-mono text-zinc-300 focus:outline-none focus:border-orange-500/50 placeholder:text-zinc-800 resize-none transition-all"
                            />
                            <button 
                              onClick={() => {
                                 const qEl = document.getElementById("user-question") as HTMLTextAreaElement;
                                 const question = qEl?.value;
                                 if (!question || !question.trim()) {
                                   addToast("Digite sua dúvida primeiro.", "info");
                                   addLog("[SISTEMA] Por favor, digite sua dúvida antes de enviar.");
                                   return;
                                 }
                                 const text = encodeURIComponent(`Olá! Tenho uma dúvida sobre a contratação do bot:\n\n"${question}"`);
                                 window.open(`https://wa.me/557388226235?text=${text}`, "_blank");
                              }}
                              className="w-full py-3.5 rounded bg-green-600 hover:bg-green-500 text-white font-black uppercase text-[10px] tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-lg group active:scale-[0.98]"
                            >
                               <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform" />
                               ENVIAR DÚVIDA VIA WHATSAPP
                            </button>
                         </div>
                      </div>
                   </div>

                   {/* Grid de Categorias para Navegação Rápida */}
                   <div className="space-y-6">
                      <SectionTitle title="Navegação Rápida" description="Acesse as categorias de configuração diretamente." />
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                         {sidebarItems.filter(i => i.id !== "Início").map((item) => (
                           <CategoryGridButton 
                              key={item.id}
                              label={item.label}
                              icon={item.icon}
                              active={activeTab === item.id}
                              onClick={() => setActiveTab(item.id)}
                           />
                         ))}
                      </div>
                   </div>

                   {/* Banner de Rodapé (imgbb) */}
                   <div className="w-full pt-12">
                      <div className="w-full bg-[#0a0a0a] border border-zinc-800/40 rounded-xl overflow-hidden shadow-2xl relative group">
                         <div className="w-full bg-black/40 flex items-center justify-center relative">
                            {/* Official Image from imgbb */}
                            <img 
                              src="https://i.ibb.co/WvLG4hkv/venda-bot-IA.jpg" 
                              alt="Banner Oficial Lords BAS" 
                              className="w-full h-auto block relative z-10 transition-transform duration-700 group-hover:scale-[1.02]"
                              referrerPolicy="no-referrer"
                            />
                            
                            {/* Glass overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 z-20 pointer-events-none" />
                            
                            {/* Decorative Frame */}
                            <div className="absolute inset-0 border-[4px] md:border-[10px] border-[#0a0a0a] z-30 pointer-events-none" />
                            <div className="absolute inset-0.5 md:inset-1 border border-orange-500/10 z-30 pointer-events-none" />
                         </div>
                         
                         <div className="bg-gradient-to-r from-orange-500/10 via-transparent to-orange-500/10 h-1" />
                      </div>
                      <div className="mt-4 text-center pb-8">
                         <p className="text-[8px] font-mono text-zinc-700 uppercase tracking-widest">Sistema de Automação Independente @ 2024</p>
                      </div>
                   </div>
                </div>
              )}

              {activeTab === "Geral" && (
                <div className="space-y-12">
                   <SectionTitle title="Comando Central" description="Ações rápidas e manutenção do castelo." />
                   
                   <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      {[
                        { id: "autoOpenChests", label: "Abrir Baús", icon: Package, section: "miscSettings" },
                        { id: "autoMysteryBox", label: "Caixa Mistério", icon: Gift, section: "miscSettings" },
                        { id: "autoTreasureTrove", label: "Tesouro Gemas", icon: Database, section: "miscSettings" },
                        { id: "autoArtifactChests", label: "Baú Artefatos", icon: Scroll, section: "miscSettings" },
                        { id: "autoAdminQuest", label: "Missões ADM", icon: Award, section: "miscSettings" },
                        { id: "autoGuildQuest", label: "Missões Guilda", icon: Award, section: "miscSettings" },
                        { id: "autoTerritoryQuest", label: "Missões Território", icon: Award, section: "miscSettings" },
                        { id: "autoLoginGifts", label: "Prêmios Login", icon: LogIn, section: "miscSettings" },
                        { id: "sendGuildHelp", label: "Enviar Ajuda", icon: Users, section: "miscSettings" },
                        { id: "requestGuildHelp", label: "Pedir Ajuda", icon: Users, section: "miscSettings" },
                        { id: "freeOnly", label: "Labirinto Grátis", icon: Dices, section: "mazeSettings" },
                        { id: "freeOnly", label: "Magnata Grátis", icon: Dices, section: "magnateSettings" },
                        { id: "joinRallies", label: "Entrar Ninhos", icon: Swords, section: "rallySettings" },
                        { id: "autoGifts", label: "Coletar Presentes", icon: Gift, section: "miscSettings" }
                      ].map((cat, idx) => (
                        <CategoryGridButton 
                          key={`${cat.section}-${cat.id}-${idx}`}
                          label={cat.label}
                          icon={cat.icon}
                          active={(settings[cat.section as keyof typeof settings] as any)[cat.id]}
                          onClick={() => toggleSetting(cat.section, cat.id)}
                        />
                      ))}
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                      <div className="bg-[#111] p-8 rounded-lg border border-[#222] col-span-1 text-center flex flex-col items-center justify-center">
                         <h3 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 mb-2 italic border-b border-orange-500/10 pb-2 w-full">Castelo</h3>
                         <div className="text-3xl font-black lords-gold-gradient font-display uppercase italic drop-shadow-lg leading-tight break-words mt-4">
                           {settings.castleName || "Comandante"}
                         </div>
                      </div>

                      <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-6 col-span-2">
                        <div className="flex items-center justify-between mb-6">
                           <div className="flex items-center gap-3">
                             <Settings className="w-4 h-4 text-orange-500" />
                             <span className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-100 italic">Interface do Dashboard</span>
                           </div>
                           <div className={`flex items-center gap-2 text-[9px] font-mono ${syncing ? "text-blue-400" : "text-zinc-500"}`}>
                              <RefreshCw className={`w-3 h-3 ${syncing ? 'animate-spin' : ''}`} />
                              {syncing ? "Sincronizando..." : "Sincronizado"}
                           </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <button 
                              onClick={sendToWhatsApp}
                              className="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded font-black uppercase text-[9px] tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-lg"
                            >
                              <MessageSquare className="w-4 h-4" />
                              WhatsApp: {settings.castleName || "Comandante"}
                            </button>
                            <button 
                              onClick={copyToClipboard}
                              className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 py-3 rounded font-black uppercase text-[9px] tracking-[0.2em] transition-all flex items-center justify-center gap-2"
                            >
                              <Copy className="w-4 h-4" />
                              Copiar
                            </button>
                            <button 
                              onClick={() => setShowBackupModal(true)}
                              className={`w-full py-3 rounded font-black uppercase text-[9px] tracking-[0.2em] transition-all flex items-center justify-center gap-2 border ${backupSuccess ? 'bg-green-600 border-green-500 text-white' : 'bg-black border-orange-500/30 text-orange-400 hover:border-orange-500 hover:bg-orange-500/10'}`}
                            >
                              <Database className="w-4 h-4" />
                              {backupSuccess ? "Backup Salvo!" : "Criar Backup"}
                            </button>
                            <button 
                              onClick={() => setShowRestoreModal(true)}
                              className="w-full bg-black border border-orange-500/30 text-orange-400 hover:border-orange-500 hover:bg-orange-500/10 py-3 rounded font-black uppercase text-[9px] tracking-[0.2em] transition-all flex items-center justify-center gap-2"
                            >
                              <RefreshCw className="w-4 h-4" />
                              Restaurar
                            </button>
                            <button 
                              onClick={() => setShowResetModal(true)}
                              className="w-full bg-black border border-red-500/30 text-red-500 hover:border-red-500 hover:bg-red-500/10 py-3 rounded font-black uppercase text-[9px] tracking-[0.2em] transition-all flex items-center justify-center gap-2 col-span-2 mt-2"
                            >
                              <LogOut className="w-4 h-4" />
                              Reset de Fábrica
                            </button>
                        </div>
                      </div>
                   </div>
                </div>
              )}


              {activeTab === "Coleta" && (
                <div className="space-y-12">
                   <SectionTitle title="Módulo de Coleta" description="Automatize a extração de recursos terrestres." />
                   
                   <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                        { id: 0, label: "Comida", icon: Database },
                        { id: 1, label: "Madeira", icon: Hammer },
                        { id: 2, label: "Pedra", icon: Square },
                        { id: 3, label: "Minério", icon: ShieldAlert },
                        { id: 4, label: "Ouro", icon: Award },
                        { id: 5, label: "Gemas", icon: Zap }
                      ].map((resource) => (
                        <CategoryGridButton 
                          key={resource.id}
                          label={resource.label}
                          icon={resource.icon}
                          active={settings.gatherSettings?.typesToGather?.[resource.id]}
                          onClick={() => {
                            const current = settings.gatherSettings?.typesToGather || [false, false, false, false, false, false];
                            const newTypes = [...current];
                            newTypes[resource.id] = !newTypes[resource.id];
                            const next = {
                              ...settings,
                              gatherSettings: { ...settings.gatherSettings, typesToGather: newTypes }
                            };
                            setSettings(next);
                            syncSettings(next);
                          }}
                        />
                      ))}
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-12 border-t border-orange-500/10">
                      <div className="space-y-4">
                        <SettingsToggle 
                          label="Auto Coletar" 
                          active={settings.gatherSettings.gatherResources} 
                          toggle={() => toggleSetting("gatherSettings", "gatherResources")} 
                        />
                         <div className="bg-[#111] p-6 rounded-lg border border-[#222] space-y-4">
                            <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 border-b border-zinc-800 pb-2">Níveis de Coleta</h4>
                            <div className="flex justify-between">
                               {[1, 2, 3, 4, 5].map((lvl, idx) => (
                                  <button 
                                    key={lvl} 
                                    onClick={() => {
                                       const current = settings.gatherSettings?.levelsToGather || [false, false, false, false, false, false];
                                       const newLevels = [...current];
                                       newLevels[idx] = !newLevels[idx];
                                       const next = {
                                         ...settings,
                                         gatherSettings: { ...settings.gatherSettings, levelsToGather: newLevels }
                                       };
                                       setSettings(next);
                                       syncSettings(next);
                                    }}
                                    className={`w-10 h-10 rounded border ${settings.gatherSettings?.levelsToGather?.[idx] ? 'bg-orange-500 text-black border-orange-500' : 'bg-transparent text-zinc-500 border-zinc-800'} transition-all font-mono text-xs font-bold`}
                                   >
                                   {lvl}
                                 </button>
                               ))}
                            </div>
                         </div>
                      </div>
                      <div className="flex flex-col gap-4">
                         <SettingsToggle label="Equipamento de Coleta" active={settings.gatherSettings.useGatherGear} toggle={() => toggleSetting("gatherSettings", "useGatherGear")} />
                         <div className="flex items-center gap-4 bg-orange-500/5 p-6 rounded border border-orange-500/10 h-full">
                           <Activity className="w-8 h-8 text-orange-500/40" />
                           <p className="text-xs text-zinc-500 font-mono italic leading-relaxed">
                             O bot selecionará automaticamente o herói com maior bônus de coleta para cada tipo de recurso selecionado acima.
                           </p>
                        </div>
                      </div>
                   </div>
                </div>
              )}

              {activeTab === "Caça" && (
                <div className="space-y-12">
                   <SectionTitle title="Caçador de Elite" description="Configure as expedições de caça a monstros." />
                   
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {[
                        { id: "autoHunting", label: "Caça Automática", icon: Sword },
                        { id: "oneKillHunt", label: "Matar com 1 Golpe", icon: Target },
                        { id: "useSharpPrey", label: "Presa Afiada (Se possível)", icon: Zap },
                        { id: "avoidGuildConflict", label: "Evitar Conflitos", icon: Users }
                      ].map((cat) => (
                        <CategoryGridButton 
                          key={cat.id}
                          label={cat.label}
                          icon={cat.icon}
                          active={settings.monsterSettings[cat.id as keyof typeof settings.monsterSettings] as boolean}
                          onClick={() => toggleSetting("monsterSettings", cat.id)}
                        />
                      ))}
                   </div>

                   <div className="bg-[#111] p-6 rounded-lg border border-[#222] space-y-6">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 border-b border-orange-500/10 pb-2 flex items-center gap-2">
                        <Activity className="w-3 h-3" /> Níveis de Monstros
                      </h4>
                      <div className="flex justify-between max-w-lg mx-auto">
                         {[1, 2, 3, 4, 5].map((lvl, idx) => (
                            <button 
                              key={lvl} 
                              onClick={() => {
                                 const current = settings.monsterSettings.levelsToHunt || [false, false, false, false, false];
                                 const newLevels = [...current];
                                 newLevels[idx] = !newLevels[idx];
                                 const next = {
                                   ...settings,
                                   monsterSettings: { ...settings.monsterSettings, levelsToHunt: newLevels }
                                 };
                                 setSettings(next);
                                 syncSettings(next);
                              }}
                              className={`w-12 h-12 rounded-xl border flex flex-col items-center justify-center transition-all ${settings.monsterSettings.levelsToHunt?.[idx] ? 'bg-orange-500 text-black border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.4)]' : 'bg-black border-zinc-800 text-zinc-600'}`}
                            >
                               <span className="text-[10px] font-black leading-none mb-1">NÍVEL</span>
                               <span className="text-lg font-black leading-none">{lvl}</span>
                            </button>
                         ))}
                      </div>
                   </div>

                   <div className="bg-[#111] border border-[#222] p-8 rounded-lg">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-orange-500 mb-6 italic border-b border-orange-500/10 pb-2">Configuração de Caça</h4>
                        <div className="flex items-center gap-4 bg-orange-500/5 p-6 rounded border border-orange-500/10 h-full">
                           <Activity className="w-8 h-8 text-orange-500/40" />
                           <p className="text-xs text-zinc-500 font-mono italic leading-relaxed">
                             O bot selecionará automaticamente os melhores heróis (Mágicos ou Agilidade) para cada tipo de monstro baseado nos heróis disponíveis em seu castelo.
                           </p>
                        </div>
                     </div>
                </div>
              )}
              {activeTab === "Eventos" && (
                <div className="space-y-12">
                   <SectionTitle title="Eventos do Reino" description="Participe de eventos e desafios automaticamente." />
                   <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {[
                        { id: "guildFestival", label: "Festival das Guildas", icon: Gift },
                        { id: "frostyCommissions", label: "Comissões Geladas", icon: Snowflake },
                        { id: "pinball", label: "Pinball", icon: Circle },
                        { id: "lottery", label: "Loteria", icon: Ticket },
                        { id: "fireworks", label: "Fogos Artifícios", icon: Sparkles },
                        { id: "others", label: "Outros Eventos", icon: MoreHorizontal }
                      ].map((cat) => (
                        <CategoryGridButton 
                          key={cat.id}
                          label={cat.label}
                          icon={cat.icon}
                          active={settings.eventSettings[cat.id as keyof typeof settings.eventSettings]}
                          onClick={() => toggleSetting("eventSettings", cat.id)}
                        />
                      ))}
                   </div>
                   <div className="bg-[#111] p-6 rounded-lg border border-[#222]">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 mb-4 border-b border-orange-500/10 pb-2 flex items-center gap-2">
                        <Activity className="w-3 h-3" /> Status do Módulo
                      </h4>
                      <p className="text-sm font-mono leading-relaxed text-zinc-500 italic">
                        O módulo de eventos sincroniza com o calendário do jogo para otimizar recompensas e rankings.
                      </p>
                   </div>
                </div>
              )}
              {activeTab === "Escudo" && (
                <div className="space-y-12">
                   <SectionTitle title="Módulo de Proteção" description="Garanta a segurança do seu castelo 24/7." />
                   
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {[
                        { id: "alwaysOpenShield", label: "Escudo Automático", icon: Shield },
                        { id: "shieldWhenAttacked", label: "Reagir a Ataques", icon: ShieldAlert },
                        { id: "shieldWhenRallied", label: "Proteção Rally", icon: Flag },
                        { id: "recallGatherTroopsWhenUnderAttack", label: "Recolher Coleta", icon: Database }
                      ].map((cat) => (
                        <CategoryGridButton 
                          key={cat.id}
                          label={cat.label}
                          icon={cat.icon}
                          active={settings.protectionSettings[cat.id as keyof typeof settings.protectionSettings] as boolean}
                          onClick={() => toggleSetting("protectionSettings", cat.id)}
                        />
                      ))}
                   </div>

                   <div className="bg-[#111] p-6 rounded-lg border border-[#222] mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706] mb-4">Estratégia de Defesa</h4>
                        <p className="text-sm font-mono leading-relaxed text-zinc-500 italic">
                          O sistema prioriza a segurança total. Se ativado, o bot usará escudos preventivamente ou reagirá a ameaças detectadas.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

              {/* Other modules placeholder */}
              {activeTab === "Pesquisa" && (
                <div className="space-y-12">
                   <SectionTitle title="Academia de Pesquisa" description="Selecione as tecnologias que o bot deve priorizar." />
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { id: "economia", label: "Economia", icon: Database },
                        { id: "defesa", label: "Defesa", icon: Shield },
                        { id: "militar", label: "Militar", icon: Sword },
                        { id: "cacaMons", label: "Caça Mons.", icon: Target },
                        { id: "evoluirDefesas", label: "Evoluir Defesas", icon: ShieldAlert },
                        { id: "atualizarForcaMilitar", label: "Atualizar Força Militar", icon: Zap },
                        { id: "liderancaExercito", label: "Liderança do Exército", icon: Users },
                        { id: "comandoMilitar", label: "Comando Militar", icon: Award },
                        { id: "familiares", label: "Familiares", icon: Bird },
                        { id: "batalhasFamiliar", label: "Batalhas de Familiar", icon: Flame },
                        { id: "selos", label: "Selos", icon: Scroll },
                        { id: "batalhasWonder", label: "Batalhas no Wonder", icon: Flag },
                        { id: "equipamento", label: "Equipamento", icon: Hammer },
                        { id: "batalhasAvancadasWonder", label: "Batalhas Avançadas", icon: Castle },
                        { id: "despertarMagico", label: "Despertar Mágico", icon: Sparkles },
                        { id: "dueloGuilda", label: "Duelo da Guilda", icon: Swords }
                      ].map((cat) => (
                        <CategoryGridButton
                          key={cat.id}
                          label={cat.label}
                          icon={cat.icon}
                          active={settings.researchSettings?.categories?.[cat.id as keyof typeof settings.researchSettings.categories]}
                          onClick={() => {
                            const next = {
                              ...settings,
                              researchSettings: {
                                ...settings.researchSettings,
                                categories: {
                                  ...(settings.researchSettings?.categories || {}),
                                  [cat.id]: !settings.researchSettings?.categories?.[cat.id as keyof typeof settings.researchSettings.categories]
                                }
                              }
                            };
                            setSettings(next);
                            syncSettings(next);
                          }}
                        />
                      ))}
                   </div>

                   <div className="bg-[#111] border border-[#222] p-6 rounded-lg">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 mb-6 border-b border-orange-500/10 pb-2 flex items-center gap-2">
                        <Settings className="w-3 h-3" /> Configurações de Pesquisa
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                           <SettingsToggle label="Auto Pesquisa" active={settings.researchSettings.autoResearch} toggle={() => toggleSetting("researchSettings", "autoResearch")} />
                           <SettingsToggle label="Usar Tecnolabes" active={settings.researchSettings.useTechnolabes} toggle={() => toggleSetting("researchSettings", "useTechnolabes")} />
                        </div>
                        <div className="flex items-center gap-4 bg-orange-500/5 p-4 rounded border border-orange-500/10">
                           <Activity className="w-8 h-8 text-orange-500/40" />
                           <p className="text-xs text-zinc-500 font-mono italic leading-relaxed">
                             O bot pesquisará automaticamente os itens das categorias selecionadas, priorizando menor tempo se múltiplos estiverem disponíveis.
                           </p>
                        </div>
                      </div>
                   </div>
                </div>
              )}

              {activeTab === "Exército" && (
                <div className="space-y-12">
                   <SectionTitle title="Quartel General" description="Gerencie o treinamento e recuperação de tropas." />
                   
                   <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                      {[
                        { id: "infantaria", label: "Infantaria", icon: Sword },
                        { id: "atiradores", label: "Atiradores", icon: Target },
                        { id: "cavalaria", label: "Cavalaria", icon: Zap },
                        { id: "t1", label: "Tropas T1", icon: Shield },
                        { id: "t2", label: "Tropas T2", icon: ShieldAlert },
                        { id: "t3", label: "Tropas T3", icon: Award },
                        { id: "t4", label: "Tropas T4", icon: Award },
                        { id: "t5", label: "Tropas T5", icon: Flame },
                        { id: "autoHealTroops", label: "Auto Curar", icon: Activity },
                        { id: "autoHealSanctuary", label: "Santuário", icon: Sparkles }
                      ].map((cat) => {
                         const isAction = ["autoHealTroops", "autoHealSanctuary"].includes(cat.id);
                         const active = isAction 
                           ? (settings.troopSettings?.[cat.id as keyof typeof settings.troopSettings] as boolean)
                           : (settings.troopSettings?.categories as any)?.[cat.id];
                         
                         return (
                           <CategoryGridButton 
                              key={cat.id}
                              label={cat.label}
                              icon={cat.icon}
                              active={active}
                              onClick={() => {
                                if (isAction) {
                                  toggleSetting("troopSettings", cat.id);
                                } else {
                                   const next = {
                                      ...settings,
                                      troopSettings: {
                                        ...settings.troopSettings,
                                        categories: {
                                      ...(settings.troopSettings?.categories || {}),
                                      [cat.id]: !(settings.troopSettings?.categories as any)?.[cat.id]
                                    }
                                      }
                                   };
                                   setSettings(next);
                                   syncSettings(next);
                                }
                              }}
                           />
                         );
                      })}
                   </div>

                   <div className="bg-[#111] border border-[#222] p-8 rounded-lg">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 mb-6 border-b border-orange-500/10 pb-2 flex items-center gap-2">
                        <Settings className="w-3 h-3" /> Configuração de Treinamento
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-4">
                            <SettingsToggle label="Auto Treinar" active={settings.troopSettings.autoTrainTroops} toggle={() => toggleSetting("troopSettings", "autoTrainTroops")} />
                            <SettingsToggle label="Girar Treinamento" active={settings.troopSettings.rotateTraining} toggle={() => toggleSetting("troopSettings", "rotateTraining")} />
                         </div>
                         <div className="flex items-center gap-4 bg-orange-500/5 p-6 rounded border border-orange-500/10">
                           <Activity className="w-8 h-8 text-orange-500/40" />
                           <p className="text-xs text-zinc-500 font-mono italic leading-relaxed">
                             O bot treinará tropas sem limites de quantidade, priorizando as categorias e tiers (T1-T5) selecionados acima conforme a disponibilidade de recursos.
                           </p>
                        </div>
                      </div>
                   </div>
                </div>
              )}

              {activeTab === "Construção" && (
                <div className="space-y-12">
                   <SectionTitle title="Mestre de Obras" description="Gerencie a expansão automática do território." />
                   
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {[
                        { id: "nenhum", label: "Nenhum", icon: Circle },
                        { id: "fazenda", label: "Fazenda", icon: Database },
                        { id: "minas", label: "Minas", icon: ShieldAlert },
                        { id: "serraria", label: "Serraria", icon: Hammer },
                        { id: "pedreira", label: "Pedreira", icon: Square },
                        { id: "casarao", label: "Casarão", icon: Castle },
                        { id: "caserna", label: "Caserna", icon: Sword },
                        { id: "enfermaria", label: "Enfermaria", icon: Activity },
                        { id: "ginasio", label: "Ginásio", icon: Trophy },
                        { id: "fontes", label: "Fontes", icon: Sparkles }
                      ].map((cat) => (
                        <CategoryGridButton 
                           key={cat.id}
                           label={cat.label}
                           icon={cat.icon}
                           active={(settings.buildSettingsNew?.categories as any)?.[cat.id]}
                           onClick={() => {
                              const next = {
                                ...settings,
                                buildSettingsNew: {
                                  ...(settings.buildSettingsNew || {}),
                                  categories: {
                                    ...(settings.buildSettingsNew?.categories || {}),
                                    [cat.id]: !(settings.buildSettingsNew?.categories as any)?.[cat.id]
                                  }
                                }
                              };
                              setSettings(next);
                              syncSettings(next);
                           }}
                        />
                      ))}
                   </div>

                   <div className="bg-[#111] border border-[#222] p-8 rounded-lg">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 mb-6 border-b border-orange-500/10 pb-2 flex items-center gap-2">
                        <Hammer className="w-3 h-3" /> Configuração de Construção
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-4">
                            <SettingsToggle label="Auto Construir" active={settings.buildSettingsNew.autoBuild} toggle={() => toggleSetting("buildSettingsNew", "autoBuild")} />
                            <SettingsToggle label="Auto Upgrade" active={settings.buildSettingsNew.autoUpgrade} toggle={() => toggleSetting("buildSettingsNew", "autoUpgrade")} />
                         </div>
                         <div className="flex items-center gap-4 bg-orange-500/5 p-6 rounded border border-orange-500/10">
                           <Activity className="w-8 h-8 text-orange-500/40" />
                           <p className="text-xs text-zinc-500 font-mono italic leading-relaxed">
                             O sistema construirá e evoluirá automaticamente os edifícios das categorias selecionadas priorizando o aumento de poder.
                           </p>
                        </div>
                      </div>
                   </div>
                </div>
              )}
              {activeTab === "Heróis" && (
                <div className="space-y-12">
                   <SectionTitle title="Módulo de Heróis" description="Automatize estágios, troféus e evolução de heróis." />
                   
                   <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                        { id: "autoStage", label: "Auto Estágio", icon: Sword },
                        { id: "sweepStages", label: "Varredura", icon: RefreshCw },
                        { id: "autoHireHeroes", label: "Auto Contratar", icon: Users },
                        { id: "autoColosseum", label: "Ataque Coliseu", icon: Swords },
                        { id: "useStamina", label: "Usar Vigor (STA)", icon: Flame }
                      ].map((cat) => (
                        <CategoryGridButton 
                           key={cat.id}
                           label={cat.label}
                           icon={cat.icon}
                           active={(settings.heroSettings as any)?.[cat.id]}
                           onClick={() => toggleSetting("heroSettings", cat.id)}
                        />
                      ))}
                   </div>

                   <div className="bg-[#111] border border-[#222] p-8 rounded-lg">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 mb-6 border-b border-orange-500/10 pb-2 flex items-center gap-2">
                        <Activity className="w-3 h-3" /> Estratégia de Heróis
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-4">
                            <div className="bg-black/40 p-4 rounded-lg border border-zinc-800">
                               <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">Tipo de Varredura</p>
                               <div className="flex gap-2">
                                  {["Normal", "Elite"].map(type => (
                                    <button 
                                      key={type}
                                      onClick={() => {
                                        const next = { ...settings, heroSettings: { ...settings.heroSettings, sweepType: type } };
                                        setSettings(next);
                                        syncSettings(next);
                                      }}
                                      className={`flex-1 py-2 rounded text-[10px] font-black uppercase tracking-widest transition-all ${settings.heroSettings.sweepType === type ? 'bg-orange-500 text-black' : 'bg-zinc-900 text-zinc-500 border border-zinc-800'}`}
                                    >
                                      {type}
                                    </button>
                                  ))}
                               </div>
                            </div>
                         </div>
                         <div className="flex items-center gap-4 bg-orange-500/5 p-6 rounded border border-orange-500/10 h-full">
                           <Activity className="w-8 h-8 text-orange-500/40" />
                           <p className="text-xs text-zinc-500 font-mono italic leading-relaxed">
                             O bot completará automaticamente estágios normais e de elite, coletando troféus e contratando novos heróis sempre que possível.
                           </p>
                         </div>
                         <div className="bg-black/40 p-6 rounded-lg border border-zinc-800 flex flex-col justify-center">
                            <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 mb-4 flex items-center gap-2">
                               <Sword className="w-3 h-3" /> Heróis a Evoluir
                            </h4>
                            <textarea 
                               placeholder="Digite os nomes dos heróis (Ex: Cavaleiro da Morte, Prima Donna...)"
                               value={settings.heroSettings.heroList}
                               onChange={(e) => {
                                 const next = { ...settings, heroSettings: { ...settings.heroSettings, heroList: e.target.value } };
                                 setSettings(next);
                                 syncSettings(next);
                               }}
                               className="w-full h-24 bg-zinc-900/50 border border-zinc-800 rounded p-3 text-xs font-mono text-zinc-300 focus:outline-none focus:border-orange-500/50 placeholder:text-zinc-700 resize-none"
                            />
                            <p className="text-[9px] font-mono text-zinc-600 mt-2 italic">
                               O bot priorizará a varredura e o uso de vigor para os nomes listados acima.
                            </p>
                         </div>
                      </div>
                   </div>
                </div>
              )}
              {activeTab === "Familiares" && (
                <div className="space-y-12">
                   <SectionTitle title="Covil de Familiares" description="Gerencie pactos, treinamento e habilidades." />
                   
                   <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                      {[
                        { id: "autoPact", label: "Auto Pactos", icon: Scroll },
                        { id: "pact2A", label: "Pactos 2A", icon: Scroll },
                        { id: "pact2B", label: "Pactos 2B", icon: Scroll },
                        { id: "pact3", label: "Pactos 3", icon: Scroll },
                        { id: "pact4", label: "Pactos 4", icon: Scroll },
                        { id: "autoTrain", label: "Auto Treinar", icon: Activity },
                        { id: "autoEnhance", label: "Aprimorar", icon: Sparkles },
                        { id: "autoAwaken", label: "Auto Despertar", icon: Flame },
                        { id: "shattering", label: "Quebrar Fragmentos", icon: Target }
                      ].map((cat) => (
                        <CategoryGridButton 
                           key={cat.id}
                           label={cat.label}
                           icon={cat.icon}
                           active={(settings.familiarSettings as any)?.[cat.id]}
                           onClick={() => toggleSetting("familiarSettings", cat.id)}
                        />
                      ))}
                   </div>

                   <div className="bg-[#111] border border-[#222] p-8 rounded-lg mt-12">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 mb-6 border-b border-orange-500/10 pb-2 flex items-center gap-2">
                        <Activity className="w-3 h-3" /> Gestão de Familiares
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="flex items-center gap-4 bg-orange-500/5 p-6 rounded border border-orange-500/10 h-full">
                           <Activity className="w-8 h-8 text-orange-500/40" />
                           <p className="text-xs text-zinc-500 font-mono italic leading-relaxed">
                             O bot gerenciará automaticamente seus familiares, garantindo que o ginásio esteja sempre ocupado, pactos sejam produzidos e habilidades carregadas sejam utilizadas assim que disponíveis.
                           </p>
                         </div>
                         <div className="bg-black/40 p-6 rounded-lg border border-zinc-800 flex flex-col justify-center">
                            <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#d97706]/60 mb-4 flex items-center gap-2">
                               <Scroll className="w-3 h-3" /> Familiares a Evoluir
                            </h4>
                            <textarea 
                               placeholder="Digite os nomes dos familiares (Ex: Aqua-Iris, Grifinho...)"
                               value={settings.familiarSettings.familiarList}
                               onChange={(e) => {
                                 const next = { ...settings, familiarSettings: { ...settings.familiarSettings, familiarList: e.target.value } };
                                 setSettings(next);
                                 syncSettings(next);
                               }}
                               className="w-full h-24 bg-zinc-900/50 border border-zinc-800 rounded p-3 text-xs font-mono text-zinc-300 focus:outline-none focus:border-orange-500/50 placeholder:text-zinc-700 resize-none"
                            />
                            <p className="text-[9px] font-mono text-zinc-600 mt-2 italic">
                               O bot priorizará o treinamento e uso de fragmentos para os nomes listados acima.
                            </p>
                         </div>
                      </div>
                   </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Toast System */}
      <div className="fixed bottom-8 right-8 z-[200] flex flex-col gap-4 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className={`pointer-events-auto px-6 py-4 rounded-xl border flex items-center gap-3 shadow-2xl min-w-[280px] ${
                toast.type === 'success' ? 'bg-[#050505] border-green-500/50 text-green-400' :
                toast.type === 'error' ? 'bg-[#050505] border-red-500/50 text-red-400' :
                'bg-[#050505] border-orange-500/50 text-orange-400'
              }`}
            >
              {toast.type === 'success' && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
              {toast.type === 'error' && <ShieldAlert className="w-5 h-5 flex-shrink-0" />}
              {toast.type === 'info' && <Bell className="w-5 h-5 flex-shrink-0" />}
              <span className="text-xs font-black uppercase tracking-widest">{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Backup/Restore/Reset Modals */}
      <AnimatePresence>
        {(showBackupModal || showRestoreModal || showResetModal) && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              onClick={() => {
                setShowBackupModal(false);
                setShowRestoreModal(false);
                setShowResetModal(false);
              }}
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className={`relative w-full max-w-sm bg-[#0a0a0a] border rounded-2xl p-8 overflow-hidden shadow-2xl ${showResetModal ? 'border-red-500/20' : 'border-[#d97706]/20'}`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                 <Database className={`w-24 h-24 ${showResetModal ? 'text-red-500' : 'text-orange-500'}`} />
              </div>
              
              <div className="relative z-10 text-center">
                 <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 border ${showResetModal ? 'bg-red-500/10 border-red-500/20' : 'bg-orange-500/10 border-orange-500/20'}`}>
                    {showBackupModal && <Database className="w-8 h-8 text-orange-500" />}
                    {showRestoreModal && <RefreshCw className="w-8 h-8 text-orange-500" />}
                    {showResetModal && <LogOut className="w-8 h-8 text-red-500" />}
                 </div>
                 
                 <h3 className={`text-xl font-black font-display uppercase italic leading-none mb-3 ${showResetModal ? 'text-red-500' : 'lords-gold-gradient'}`}>
                    {showBackupModal && "CRIAR BACKUP MANUAL?"}
                    {showRestoreModal && "RESTAURAR BACKUP?"}
                    {showResetModal && "RESET DE FÁBRICA?"}
                 </h3>
                 
                 <p className="text-zinc-500 text-xs font-mono leading-relaxed mb-8">
                    {showBackupModal && "Isso salvará uma cópia de segurança das suas configurações atuais no navegador."}
                    {showRestoreModal && "Isso substituirá as configurações atuais por aquelas salvas no último backup realizado."}
                    {showResetModal && "ATENÇÃO: Todas as suas configurações serão apagadas permanentemente e você será desconectado."}
                 </p>
                 
                 <div className="space-y-3">
                    <button 
                      onClick={() => {
                        if (showBackupModal) createManualBackup();
                        if (showRestoreModal) restoreManualBackup();
                        if (showResetModal) factoryReset();
                      }}
                      className={`w-full py-4 rounded text-white font-black uppercase text-[10px] tracking-[0.2em] transition-all hover:brightness-110 shadow-lg ${
                        showResetModal 
                          ? 'bg-gradient-to-b from-red-500 to-red-700 shadow-[0_4px_0_#991b1b]' 
                          : 'bg-gradient-to-b from-orange-500 to-orange-700 shadow-[0_4px_0_#78350f]'
                      }`}
                    >
                       CONFIRMAR AÇÃO
                    </button>
                    <button 
                      onClick={() => {
                        setShowBackupModal(false);
                        setShowRestoreModal(false);
                        setShowResetModal(false);
                      }}
                      className="w-full py-3 rounded text-zinc-500 hover:text-zinc-300 font-black uppercase text-[9px] tracking-[0.2em] transition-all"
                    >
                       CANCELAR
                    </button>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LandingFeature({ icon: Icon, label }: { icon: any, label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 bg-[#111] p-4 rounded-xl border border-white/5">
      <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center">
        <Icon className="w-5 h-5 text-zinc-400" />
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{label}</span>
    </div>
  );
}

function StatHeader({ label, value, color = "text-white" }: { label: string, value: string, color?: string }) {
  return (
    <div className="text-right">
      <p className="text-[9px] text-[#d97706]/60 uppercase tracking-[0.2em] font-black mb-0.5">{label}</p>
      <p className={`font-display text-sm font-black tracking-tight ${color}`}>{value}</p>
    </div>
  );
}

function AccountDetail({ label, value, highlight = false }: { label: string, value: string, highlight?: boolean }) {
  return (
    <div className="flex justify-between items-center py-3 border-b border-orange-500/5 last:border-0 group">
      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#d97706]/50 group-hover:text-orange-500/80 transition-colors">{label}</span>
      <span className={`text-xs font-bold tracking-tight px-2 py-0.5 rounded ${highlight ? 'bg-orange-500/10 text-orange-400 font-display italic' : 'text-zinc-200 bg-white/5'}`}>{value}</span>
    </div>
  );
}

function DashboardStat({ label, value, subValue }: { label: string, value: string, subValue?: string }) {
  return (
    <div className="bg-black/40 p-4 rounded border border-orange-500/10 hover:border-orange-500/30 transition-colors shadow-inner group">
      <p className="text-[9px] font-black text-orange-500/50 uppercase tracking-[0.2em] mb-2 group-hover:text-orange-500 transition-colors">{label}</p>
      <p className="text-2xl font-black tracking-tighter text-zinc-100 font-display">{value}</p>
      {subValue && <p className="text-[10px] font-mono text-zinc-600 mt-1 uppercase tracking-widest">{subValue}</p>}
    </div>
  );
}

function SummaryCard({ title, value, trend, icon: Icon }: { title: string, value: string, trend: string, icon: any }) {
  return (
    <div className="lords-card p-6 rounded flex items-center justify-between group hover:border-[#d97706]/50 transition-all cursor-pointer relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="flex items-center gap-4 relative z-10">
        <div className="p-3.5 bg-gradient-to-b from-[#1a1a1a] to-[#050505] rounded-lg border border-orange-500/10 group-hover:border-orange-500/40 transition-colors group-hover:shadow-[0_0_15px_rgba(217,119,6,0.1)]">
          <Icon className="w-5 h-5 text-orange-500/60 group-hover:text-orange-500 transition-colors" />
        </div>
        <div>
          <p className="text-[9px] text-[#d97706]/50 font-black uppercase tracking-[0.2em] mb-1">{title}</p>
          <p className="text-2xl font-black tracking-tighter lords-gold-gradient font-display">{value}</p>
        </div>
      </div>
      <div className={`text-[10px] font-black font-display px-2.5 py-1 rounded bg-black/40 border border-white/5 relative z-10 ${trend.startsWith('+') ? 'text-green-500' : trend.startsWith('-') ? 'text-red-500' : 'text-zinc-600'}`}>
        {trend}
      </div>
    </div>
  );
}

function QuickCmd({ label, onClick, icon: Icon }: { label: string, onClick: () => void, icon: any }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col gap-4 items-center lords-card p-8 rounded-lg transition-all group active:translate-y-1 active:shadow-none hover:border-orange-500/60 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-orange-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="w-14 h-14 bg-gradient-to-b from-[#1a1a1a] to-[#050505] rounded-xl flex items-center justify-center border-2 border-orange-500/10 group-hover:border-orange-500/50 group-hover:shadow-[0_0_20px_rgba(217,119,6,0.2)] transition-all transform group-hover:-rotate-3">
        <Icon className="w-7 h-7 text-[#d97706]/40 group-hover:text-orange-500 transition-colors" />
      </div>
      <div className="flex flex-col items-center relative z-10">
        <span className="text-[10px] font-black tracking-[0.2em] text-zinc-500 group-hover:text-zinc-100 uppercase transition-colors">{label}</span>
        <div className="w-4 h-[1px] bg-orange-500/20 mt-2 group-hover:w-8 transition-all" />
      </div>
    </button>
  );
}

function SectionTitle({ title, description }: { title: string, description: string }) {
  return (
    <div className="mb-0 border-l-4 border-orange-600 pl-4 lg:pl-8 py-2 bg-gradient-to-r from-orange-600/5 to-transparent relative overflow-hidden rounded-r-lg">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-orange-600/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-orange-600/20 to-transparent" />
      <h2 className="text-xl lg:text-4xl font-black tracking-tighter lords-gold-gradient font-display drop-shadow uppercase italic">{title}</h2>
      <p className="text-[#d97706]/40 text-[9px] lg:text-[10px] font-black uppercase tracking-[0.3em] ml-0.5">{description}</p>
    </div>
  );
}

function CategoryGridButton({ label, icon: Icon, active, onClick }: { label: string, icon: any, active: any, onClick: () => void, key?: any }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 lg:gap-3 p-3 lg:p-4 border rounded-xl transition-all relative group overflow-hidden ${
        active
          ? "bg-orange-500/10 border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.15)] text-orange-500"
          : "bg-black/40 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:bg-white/5"
      }`}
    >
      {/* Glossy overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <Icon className={`w-6 h-6 lg:w-10 lg:h-10 transition-transform group-hover:scale-110 ${active ? "text-orange-500 filter drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]" : "text-zinc-600"}`} />
      <span className="text-[10px] lg:text-[11px] font-black uppercase tracking-tighter text-center h-6 lg:h-8 flex items-center leading-none">{label}</span>
      
      {/* Progress/Status bar */}
      <div className="w-full h-1 lg:h-1.5 rounded-full overflow-hidden bg-zinc-900/50 mt-1 lg:mt-2 p-[1px]">
         <motion.div 
           initial={false}
           animate={{ width: active ? "100%" : "0%" }}
           transition={{ duration: 0.5, ease: "anticipate" }}
           className={`h-full rounded-full ${active ? "bg-gradient-to-r from-orange-600 to-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.5)]" : "bg-zinc-800"}`} 
         />
      </div>
    </button>
  );
}

function SettingsToggle({ label, active, toggle, id }: { label: string, active: boolean, toggle: () => void, id?: string }) {
  return (
    <div className="lords-card p-6 rounded-lg flex items-center justify-between hover:border-orange-500/40 transition-all group relative overflow-hidden">
      <div className="absolute inset-0 bg-white/[0.01] pointer-events-none group-hover:bg-white/[0.03] transition-colors" />
      <div>
        <p className="text-[11px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-100 transition-colors font-display">{label}</p>
      </div>
      <button 
        id={id}
        onClick={toggle}
        className={`w-14 h-7 rounded bg-black border-2 transition-all relative ${active ? 'border-orange-500 shadow-[0_0_15px_rgba(217,119,6,0.3)]' : 'border-zinc-800'}`}
      >
        <div className={`absolute top-1 w-4 h-4 rounded-sm transition-all ${active ? 'left-8 bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]' : 'left-1 bg-zinc-700'}`} />
      </button>
    </div>
  );
}

function SettingsNumber({ label, value }: { label: string, value: number }) {
  return (
    <div className="lords-card p-6 rounded-lg flex items-center justify-between group">
      <div>
        <p className="text-[11px] font-black uppercase tracking-widest text-zinc-400 font-display">{label}</p>
      </div>
      <div className="flex items-center gap-4 bg-black/40 px-3 py-2 rounded-lg border border-white/5">
         <button className="w-8 h-8 rounded bg-[#1a1a1a] border border-orange-500/10 flex items-center justify-center hover:bg-orange-500/20 hover:border-orange-500/50 transition-all font-black text-orange-500">-</button>
         <span className="font-display text-xl font-black lords-gold-gradient w-8 text-center">{value}</span>
         <button className="w-8 h-8 rounded bg-[#1a1a1a] border border-orange-500/10 flex items-center justify-center hover:bg-orange-500/20 hover:border-orange-500/50 transition-all font-black text-orange-500">+</button>
      </div>
    </div>
  );
}

function SmallInfoCard({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-gradient-to-b from-[#111] to-[#050505] border border-orange-500/5 p-5 rounded-lg shadow-inner">
      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#d97706]/40 mb-2">{label}</p>
      <p className="text-2xl font-black tracking-tighter text-zinc-300 font-display drop-shadow">{value}</p>
    </div>
  );
}
