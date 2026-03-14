"use client";

import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Lightbulb,
  FileText,
  CalendarDays,
  FolderHeart,
  LineChart,
  Bot,
  Settings,
  LogOut,
  Sparkles,
  TrendingUp,
  Play,
  CheckCircle2,
  Clock,
  ArrowRight,
  Menu,
  ChevronLeft,
  ChevronRight,
  Bell,
  Gift,
  Users,
  Map,
  UserPlus,
  Save,
  Edit2,
  Target,
  ChevronDown,
  MoreVertical,
  PlusCircle,
  GripVertical,
  Upload,
  Download,
  Smile,
  Tag,
  Search,
  CheckCircle,
  Layers,
  Monitor,
  Video,
  FileSearch,
  History,
  Archive,
  LayoutList,
  LayoutTemplate,
  ImageIcon,
  CalendarClock,
  MessageSquare,
  Send,
  Plus,
  X,
  BarChart3,
  Globe,
  Activity,
  DollarSign,
  Trash2,
  Megaphone,
  Loader2,
  Calendar,
  Sun,
  Moon,
  User,
  Heart,
  Youtube,
  Instagram,
  Twitter,
  Music,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Button, 
  IconButton, 
  Tooltip, 
  Card, 
  Typography, 
  Badge, 
  Menu as MuiMenu, 
  MenuItem, 
  ListItemIcon,
  ListItemText,
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField, 
  Select, 
  FormControl, 
  InputLabel,
  Snackbar,
  Alert
} from "@mui/material";
import CalendarioTab from "@/components/CalendarioTab";




const INITIAL_TASKS = [
  { id: 1, title: "Lançamento de Produto", description: "Finalizar o vídeo curto e as legendas persuasivas para o lançamento da nova coleção.", status: "Ideias", date: "12 Mar" },
  { id: 2, title: "SEO Blog Post", description: "Otimizar as tags H1-H3 e as meta-descriptions para a postagem de amanhã sobre IA.", status: "Para fazer", date: "13 Mar" },
  { id: 3, title: "Script TikTok Viral", description: "Escrever roteiro focado em retenção de 3 segundos e hook imediato para o Reels/TikTok.", status: "Em progresso", date: "12 Mar" },
  { id: 4, title: "Análise Semanal", description: "Revisar as métricas de alcance do Instagram e gerar relatório para o suporte técnico.", status: "Feito", date: "11 Mar" },
];

const MODULES = {
  dashboard: "Dashboard",
  criacao: "Criação",
  publicacao: "Publicação",
  comunidade: "Comunidade"
};

const SIDEBAR_ITEMS: any = {
  dashboard: [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'performance', icon: LineChart, label: 'Performance Analytics' }
  ],
  criacao: [
    { id: 'trello', icon: LayoutList, label: 'To-Do' },
    { id: 'template', icon: LayoutTemplate, label: 'Template' },
    { id: 'design', icon: ImageIcon, label: 'Design', isComingSoon: true },
    { id: 'roteiros', icon: FileText, label: 'Gerador de Roteiro' },
    { id: 'biblioteca', icon: FolderHeart, label: 'Biblioteca de Conteúdo' },
    { id: 'ideias', icon: Lightbulb, label: 'Gerador de Ideias' }
  ],
  publicacao: [
    { id: 'agendamento', icon: CalendarClock, label: 'Agendamento' },
    { id: 'calendario', icon: CalendarDays, label: 'Calendário' }
  ],
  comunidade: [
    { id: 'comentarios', icon: MessageSquare, label: 'Comentários' },
    { id: 'direct', icon: Send, label: 'Direct' },
    { id: 'creators', icon: Users, label: 'Creators' }
  ]
};

const useTheme = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const osTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setTheme(osTheme);
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => setTheme(e.matches ? 'dark' : 'light');
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove('light', 'dark');
    html.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return { theme, toggleTheme };
};

const NavItem = ({ id, icon: Icon, label, isComingSoon, activeTab, setActiveTab, isSidebarOpen }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      title={!isSidebarOpen ? label : undefined}
      className={`w-full flex items-center ${isSidebarOpen ? "px-4 space-x-4 justify-start" : "px-0 justify-center"} py-3 my-1 rounded-md group transition-all duration-300 ${
        activeTab === id
          ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] font-bold shadow-sm"
          : "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]"
      }`}
    >
      <Icon size={22} className={activeTab === id ? "text-[var(--md-sys-color-primary)] shrink-0" : "shrink-0 group-hover:scale-110 transition-transform"} />
      {isSidebarOpen && (
        <div className="flex items-center justify-between flex-1 min-w-0">
          <span className="whitespace-nowrap text-sm truncate font-medium">{label}</span>
          {isComingSoon && (
            <span className="text-[9px] bg-[var(--md-sys-color-secondary)]/10 text-[var(--md-sys-color-secondary)] px-2 py-0.5 rounded-sm font-black uppercase tracking-widest scale-90 border border-[var(--md-sys-color-secondary)]/20 whitespace-nowrap">Em Breve</span>
          )}
        </div>
      )}
    </button>
);

export default function AppDashboard() {
  const [activeModule, setActiveModule] = useState('criacao');
  const [activeTab, setActiveTab] = useState('ideias');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isWhatsNewOpen, setIsWhatsNewOpen] = useState(false);
  const [isNewIdeaModalOpen, setIsNewIdeaModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
  const [anchorElProfile, setAnchorElProfile] = useState<null | HTMLElement>(null);
  const [anchorElNotifications, setAnchorElNotifications] = useState<null | HTMLElement>(null);
  const [anchorElWhatsNew, setAnchorElWhatsNew] = useState<null | HTMLElement>(null);
  const [ideaTitle, setIdeaTitle] = useState("");
  const [ideaDesc, setIdeaDesc] = useState("");
  const [ideaInitialStatus, setIdeaInitialStatus] = useState("Ideias");
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const { theme, toggleTheme } = useTheme();

  const handleMoveTask = (taskId: number, newStatus: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const activeSidebarItems = SIDEBAR_ITEMS[activeModule as keyof typeof SIDEBAR_ITEMS] || [];

  return (
    <div className="min-h-screen bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-background)] flex flex-col font-sans overflow-hidden transition-colors duration-500">
      {/* HEADER TOPBAR - MD3 Top App Bar */}
      <header className="h-16 border-b border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface)]/80 backdrop-blur-md flex items-center justify-between shrink-0 z-50 px-6 sticky top-0">
        <div className="flex items-center h-full">
          <motion.div
            initial={false}
            animate={{ width: isSidebarOpen ? 260 : 80 }}
            className="flex items-center"
          >
             <div className="w-10 h-10 bg-[var(--md-sys-color-primary)] rounded-md flex items-center justify-center text-[var(--md-sys-color-on-primary)] shadow-md">
                <Layers size={22} />
             </div>
             {isSidebarOpen && (
               <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xl font-bold tracking-tight hidden lg:block ml-4 text-[var(--md-sys-color-on-surface)]">
                 CreatorOS <span className="text-[var(--md-sys-color-primary)] font-medium text-sm">AI</span>
               </motion.span>
             )}
          </motion.div>

          <nav className="hidden md:flex items-center space-x-2 pl-6">
             <Button
               variant={activeModule === 'dashboard' ? "contained" : "text"}
               onClick={() => { setActiveModule('dashboard'); setActiveTab('dashboard'); }}
               sx={{ borderRadius: 99, px: 3, fontWeight: 700, textTransform: 'none' }}
             >
               Dashboard
             </Button>
             <Button
               variant={activeModule === 'criacao' ? "contained" : "text"}
               onClick={() => { setActiveModule('criacao'); setActiveTab('trello'); }}
               sx={{ borderRadius: 99, px: 3, fontWeight: 700, textTransform: 'none' }}
             >
               Criação
             </Button>
             <Button
               variant={activeModule === 'publicacao' ? "contained" : "text"}
               onClick={() => { setActiveModule('publicacao'); setActiveTab('agendamento'); }}
               sx={{ borderRadius: 99, px: 3, fontWeight: 700, textTransform: 'none' }}
             >
               Publicação
             </Button>
             <Button
               variant={activeModule === 'comunidade' ? "contained" : "text"}
               onClick={() => { setActiveModule('comunidade'); setActiveTab('comentarios'); }}
               sx={{ borderRadius: 99, px: 3, fontWeight: 700, textTransform: 'none' }}
             >
               Comunidade
             </Button>
          </nav>
        </div>

        <div className="flex items-center space-x-3">
          {/* PLAN TAG */}
          <div className="hidden sm:flex items-center px-3 py-1 bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] rounded-md border border-[var(--md-sys-color-primary)]/20 shadow-sm">
             <Sparkles size={12} className="mr-1.5" />
             <span className="text-[10px] font-black uppercase tracking-widest">Plano Pro</span>
          </div>

          <div className="flex items-center space-x-1">
            {/* WHAT'S NEW */}
            <Tooltip title="O que há de novo">
               <IconButton 
                 onClick={(e) => setAnchorElWhatsNew(e.currentTarget)}
                 sx={{ color: 'var(--md-sys-color-on-surface-variant)', transition: 'all 0.2s' }}
               >
                  <Badge variant="dot" color="primary" overlap="circular">
                     <Gift size={20} />
                  </Badge>
               </IconButton>
            </Tooltip>

            {/* NOTIFICATIONS */}
            <Tooltip title="Notificações">
               <IconButton 
                 onClick={(e) => setAnchorElNotifications(e.currentTarget)}
                 sx={{ color: 'var(--md-sys-color-on-surface-variant)' }}
               >
                  <Badge variant="dot" color="error" overlap="circular">
                     <Bell size={20} />
                  </Badge>
               </IconButton>
            </Tooltip>
          </div>

          <div className="w-px h-6 bg-[var(--md-sys-color-outline-variant)] mx-1 opacity-50"></div>

          <Tooltip title="Minha Conta">
             <IconButton
               onClick={(e) => setAnchorElProfile(e.currentTarget)}
               sx={{ p: 0.5, border: '1px solid var(--md-sys-color-outline-variant)', backgroundColor: 'var(--md-sys-color-surface-container-low)', '&:hover': { backgroundColor: 'var(--md-sys-color-surface-container-high)' } }}
             >
                <div className="w-8 h-8 rounded-md bg-gradient-to-tr from-[var(--md-sys-color-primary)] to-[var(--md-sys-color-secondary)] p-[2.5px]">
                   <div className="w-full h-full rounded-md bg-[var(--md-sys-color-surface)] flex items-center justify-center overflow-hidden">
                      <User size={18} className="text-[var(--md-sys-color-primary)]" />
                   </div>
                </div>
             </IconButton>
          </Tooltip>

          <MuiMenu
            anchorEl={anchorElProfile}
            open={Boolean(anchorElProfile)}
            onClose={() => setAnchorElProfile(null)}
            PaperProps={{
              sx: {
                width: 260,
                mt: 1.5,
                borderRadius: 'var(--md-sys-shape-corner-large)',
                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                border: '1px solid var(--md-sys-color-outline-variant)',
                boxShadow: 'var(--md-sys-elevation-3)',
                backgroundImage: 'none'
              }
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
             <div className="px-5 py-4 border-b border-[var(--md-sys-color-outline-variant)] mb-2 flex items-center gap-4">
                <div className="w-10 h-10 rounded-md bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] flex items-center justify-center font-black">CP</div>
                <div className="min-w-0">
                   <p className="text-sm font-black text-[var(--md-sys-color-on-surface)] truncate">Criador Premium</p>
                   <p className="text-[10px] text-[var(--md-sys-color-on-surface-variant)] font-bold truncate opacity-60">ID #2026-0312</p>
                </div>
             </div>

             <div className="px-2 space-y-0.5">
               <MenuItem onClick={() => { setIsReferralModalOpen(true); setAnchorElProfile(null); }} sx={{ borderRadius: '12px', py: 1.5, fontBold: 700 }}>
                 <ListItemIcon><Gift size={18} className="text-[var(--md-sys-color-primary)]" /></ListItemIcon>
                 <ListItemText primary="Indicações" primaryTypographyProps={{ variant: 'body2', fontWeight: 700 }} />
               </MenuItem>

               <MenuItem onClick={() => { setActiveTab('roadmap'); setAnchorElProfile(null); }} sx={{ borderRadius: '12px', py: 1.5 }}>
                 <ListItemIcon><Map size={18} /></ListItemIcon>
                 <ListItemText primary="Roadmap Evolutivo" primaryTypographyProps={{ variant: 'body2', fontWeight: 700 }} />
               </MenuItem>

               <MenuItem onClick={() => { setAnchorElProfile(null); }} sx={{ borderRadius: '12px', py: 1.5 }}>
                 <ListItemIcon><Settings size={18} /></ListItemIcon>
                 <ListItemText primary="Configurações" primaryTypographyProps={{ variant: 'body2', fontWeight: 700 }} />
               </MenuItem>

               <MenuItem onClick={() => { toggleTheme(); setAnchorElProfile(null); }} sx={{ borderRadius: '12px', py: 1.5 }}>
                 <ListItemIcon>
                   {theme === 'dark' ? <Sun size={18} className="text-yellow-500" /> : <Moon size={18} className="text-blue-500" />}
                 </ListItemIcon>
                 <ListItemText primary={`Tema ${theme === 'dark' ? 'Claro' : 'Escuro'}`} primaryTypographyProps={{ variant: 'body2', fontWeight: 700 }} />
               </MenuItem>

               <div className="h-px bg-[var(--md-sys-color-outline-variant)] my-2 mx-2 opacity-50"></div>

               <MenuItem onClick={() => { alert("Logout realizado!"); setAnchorElProfile(null); }} sx={{ borderRadius: '12px', py: 1.5, color: 'var(--md-sys-color-error)' }}>
                 <ListItemIcon><LogOut size={18} className="text-[var(--md-sys-color-error)]" /></ListItemIcon>
                 <ListItemText primary="Sair do Sistema" primaryTypographyProps={{ variant: 'body2', fontWeight: 700 }} />
               </MenuItem>
             </div>
          </MuiMenu>
        </div>
      </header>

      {/* Main Row */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Always visible for consistent navigation */}
        <motion.aside
          animate={{ width: isSidebarOpen ? 280 : 80 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="bg-[var(--md-sys-color-surface)]/50 backdrop-blur-sm border-r border-[var(--md-sys-color-outline-variant)] flex flex-col shrink-0 relative overflow-hidden"
        >
          <div className={`flex-1 py-4 overflow-y-auto overflow-x-hidden ${isSidebarOpen ? 'px-4' : 'px-3'} space-y-1 relative z-10 custom-scrollbar`}>
            <div className={`flex items-center ${isSidebarOpen ? 'justify-between px-5' : 'justify-center px-0'} mb-6 mt-2`}>
              {isSidebarOpen && (
                <p className="text-[10px] font-black text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-widest opacity-60">
                  {MODULES[activeModule as keyof typeof MODULES]}
                </p>
              )}
              <IconButton 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                size="small"
                sx={{ 
                  color: 'var(--md-sys-color-on-surface-variant)',
                  backgroundColor: 'var(--md-sys-color-surface-container-low)',
                  border: '1px solid var(--md-sys-color-outline-variant)',
                  '&:hover': { backgroundColor: 'var(--md-sys-color-surface-container-high)' },
                  transition: 'all 0.3s'
                }}
              >
                {isSidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
              </IconButton>
            </div>

            {activeSidebarItems.map((item: any) => (
              <NavItem
                key={item.id}
                id={item.id}
                icon={item.icon}
                label={item.label}
                isComingSoon={item.isComingSoon}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isSidebarOpen={isSidebarOpen}
              />
            ))}
          </div>
        </motion.aside>

        {/* Dynamic Content Container */}
        <main className="flex-1 flex flex-col overflow-hidden relative bg-[var(--md-sys-color-background)] w-full">
            <div className={`px-8 pt-8 pb-4 shrink-0 flex flex-col md:flex-row md:items-center justify-between gap-4 ${activeTab === 'dashboard' ? 'w-full' : ''}`}>
               <h1 className="text-3xl font-black capitalize tracking-tight flex items-center gap-3 text-[var(--md-sys-color-on-surface)]">
                 {activeTab === 'roadmap' ? 'Roadmap Evolutivo' : activeTab === 'planos' ? 'Planos e Assinaturas' : (activeSidebarItems.find((i: any) => i.id === activeTab)?.label || 'Dashboard')}
               </h1>

               {activeTab === 'dashboard' && (
                  <div className="flex flex-wrap gap-3 items-center w-full md:w-auto mt-2 md:mt-0">
                    <select className="md-field !py-2 !px-4 text-sm font-bold cursor-pointer">
                      <option className="bg-[var(--md-sys-color-surface)]">Instagram</option>
                      <option className="bg-[var(--md-sys-color-surface)]">TikTok</option>
                      <option className="bg-[var(--md-sys-color-surface)]">Youtube</option>
                    </select>
                    <select className="md-field !py-2 !px-4 text-sm font-bold cursor-pointer">
                      <option className="bg-[var(--md-sys-color-surface)]">Últimos 7 dias</option>
                      <option className="bg-[var(--md-sys-color-surface)]">Últimos 30 dias</option>
                      <option className="bg-[var(--md-sys-color-surface)]">Últimos 90 dias</option>
                      <option className="bg-[var(--md-sys-color-surface)]">Todo o período</option>
                    </select>
                    <button className="md-button md-button-filled flex items-center gap-2">
                      <Plus size={18} /> Criar Post
                    </button>
                  </div>
               )}
            </div>

            <div className={`flex-1 ${activeTab === 'calendario' ? 'overflow-hidden' : 'overflow-y-auto'} ${activeTab === 'planos' ? 'px-0' : 'px-8'} pb-8 scroll-smooth`}>
              <motion.div 
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`w-full ${activeTab === 'calendario' ? 'h-full' : 'space-y-8'}`}
              >
                {activeTab === 'dashboard' && <DashboardTab />}
                {activeTab === 'trello' && <TodoTab tasks={tasks} onMoveTask={handleMoveTask} onOpenModal={(status: string) => { setIdeaInitialStatus(status); setIsNewIdeaModalOpen(true); }} />}
                {activeTab === 'ideias' && <IdeiasTab />}
                {activeTab === 'roteiros' && <RoteirosTab onOpenManual={() => { setIdeaInitialStatus("Ideias"); setIsNewIdeaModalOpen(true); }} />}
                {activeTab === 'design' && <DesignTab />}
                {activeTab === 'biblioteca' && <BibliotecaTab />}
                {activeTab === 'roadmap' && <RoadmapTab />}
                {activeTab === 'planos' && <PlanosTab />}
                {activeTab === 'calendario' && <CalendarioTab />}
                {!['dashboard', 'ideias', 'roteiros', 'roadmap', 'planos', 'trello', 'design', 'biblioteca', 'calendario'].includes(activeTab) && (
                   <div className="flex flex-col items-center justify-center h-[60vh] text-center px-6">
                     <div className="w-24 h-24 bg-[var(--md-sys-color-surface-container-high)] rounded-md flex items-center justify-center mb-8 border border-[var(--md-sys-color-outline-variant)] relative shadow-2">
                       <Bot size={42} className="text-[var(--md-sys-color-primary)] opacity-40" />
                       <div className="absolute inset-0 bg-[var(--md-sys-color-primary)]/10 rounded-md blur-2xl"></div>
                     </div>
                     <h2 className="text-3xl font-black mb-3 text-[var(--md-sys-color-on-surface)]">Em Desenvolvimento</h2>
                     <p className="text-[var(--md-sys-color-on-surface-variant)] max-w-md mb-10 text-lg font-medium opacity-80">
                       O módulo <strong className="text-[var(--md-sys-color-primary)]">{activeSidebarItems.find((i: any) => i.id === activeTab)?.label}</strong> será liberado nos próximos updates da V1.
                     </p>
                     <button 
                       onClick={() => alert("🔔 Você será notificado assim que esta página for lançada!")}
                       className="md-button md-button-filled !px-10 !py-4 flex items-center gap-3 shadow-3 active:scale-95"
                     >
                       <Bell size={20} className="animate-pulse" />
                        Receber Notificação
                     </button>
                   </div>
                )}
              </motion.div>
            </div>

            {/* NEW IDEA / SCRIPT MODAL */}
            {isNewIdeaModalOpen && (
               <div className="fixed inset-0 z-[110] flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsNewIdeaModalOpen(false)}></div>
                  <motion.div 
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="bg-[var(--md-sys-color-surface)] border border-[var(--md-sys-color-outline-variant)] rounded-[var(--md-sys-shape-corner-extra-large)] relative z-10 w-full max-w-2xl shadow-3 flex flex-col max-h-[90vh] overflow-hidden"
                  >
                     <div className="p-6 border-b border-[var(--md-sys-color-outline-variant)] flex justify-between items-center">
                        <div className="flex items-center gap-4">
                           <h2 className="text-xl font-black text-[var(--md-sys-color-on-surface)] tracking-tight">Criar Ideia</h2>
                           <select 
                             value={ideaInitialStatus}
                             onChange={(e) => setIdeaInitialStatus(e.target.value)}
                             className="md-field !py-1 !px-3 text-xs font-bold"
                           >
                              <option className="bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)]">Ideias</option>
                              <option className="bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)]">Para fazer</option>
                              <option className="bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)]">Em progresso</option>
                              <option className="bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)]">Feito</option>
                           </select>
                        </div>
                        <button onClick={() => setIsNewIdeaModalOpen(false)} className="text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] transition p-2 hover:bg-[var(--md-sys-color-surface-variant)] rounded-md">
                           <X size={20} />
                        </button>
                     </div>

                     <div className="p-8 space-y-6 overflow-y-auto custom-scrollbar">
                        <div>
                           <label className="block text-[10px] font-black text-[var(--md-sys-color-primary)] uppercase tracking-widest mb-2 pl-1">Título do Projeto</label>
                           <input 
                              type="text" 
                              placeholder="Dê um nome impactante..."
                              value={ideaTitle}
                              onChange={(e) => setIdeaTitle(e.target.value)}
                              className="w-full md-field font-bold placeholder:opacity-40"
                           />
                        </div>

                        <div>
                           <div className="flex justify-between items-center mb-2">
                              <label className="block text-[10px] font-black text-[var(--md-sys-color-primary)] uppercase tracking-widest pl-1">Descrição & Detalhes</label>
                              <button className="text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-primary)] transition"><Smile size={20} /></button>
                           </div>
                           <div className="relative">
                              <textarea 
                                 value={ideaDesc}
                                 onChange={(e) => setIdeaDesc(e.target.value)}
                                 className="w-full md-field min-h-[160px] resize-none leading-relaxed p-4"
                                 placeholder="Descreva sua visão para este conteúdo..."
                              />
                           </div>
                        </div>

                        <div>
                           <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-widest mb-2">Anexos</label>
                           <div className="border-2 border-dashed border-white/10 rounded-[4px] p-8 flex flex-col items-center justify-center gap-3 hover:border-[var(--color-primary)]/40 transition-colors cursor-pointer bg-white/5">
                              <Upload size={24} className="text-[var(--color-text-muted)]" />
                              <p className="text-sm font-medium text-[var(--color-text-sub)]">Drag & Drop file to upload</p>
                              <p className="text-[10px] text-[var(--color-text-muted)]">PNG, JPG, MP4 ou PDF (Max 50MB)</p>
                           </div>
                        </div>
                     </div>

                     <div className="p-6 border-t border-[var(--md-sys-color-outline-variant)] flex gap-3 justify-end bg-[var(--md-sys-color-surface-container-low)]">
                        <button onClick={() => setIsNewIdeaModalOpen(false)} className="md-button md-button-outlined">Cancelar</button>
                        <button 
                           onClick={() => {
                             if (!ideaTitle) return alert("Dê um título para sua ideia!");
                             const newTask = {
                               id: Date.now(),
                               title: ideaTitle,
                               description: ideaDesc,
                               status: ideaInitialStatus,
                               date: "Hoje"
                             };
                             setTasks([...tasks, newTask]);
                             setIsNewIdeaModalOpen(false);
                             setIdeaTitle("");
                             setIdeaDesc("");
                           }}
                           className="md-button md-button-filled"
                        >Salvar Ideia</button>
                     </div>
                  </motion.div>
               </div>
            )}
            
            {/* FLOATING FEEDBACK BUTTON */}
            <div className="fixed bottom-8 right-8 z-50">
               <button 
                  onClick={() => setIsFeedbackModalOpen(true)}
                  className="w-14 h-14 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] rounded-md shadow-3 hover:scale-110 active:scale-95 transition-all flex items-center justify-center relative group"
                  title="Sugerir Melhoria"
               >
                  <Megaphone size={26} />
                  <span className="absolute -top-1 -right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-md bg-[var(--md-sys-color-primary)] opacity-40"></span>
                    <span className="relative inline-flex rounded-md h-4 w-4 bg-[var(--md-sys-color-on-primary)] border-2 border-[var(--md-sys-color-primary)]"></span>
                  </span>
               </button>
            </div>
            {/* FEEDBACK MODAL */}
            {isFeedbackModalOpen && (
               <div className="fixed inset-0 z-[100] flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsFeedbackModalOpen(false)}></div>
                  <motion.div 
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="bg-[var(--md-sys-color-surface)] border border-[var(--md-sys-color-outline-variant)] p-8 rounded-[var(--md-sys-shape-corner-extra-large)] relative z-10 w-full max-w-lg shadow-3 flex flex-col gap-6"
                  >
                     <button 
                        onClick={() => setIsFeedbackModalOpen(false)}
                        className="absolute right-4 top-4 text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] transition p-2 hover:bg-[var(--md-sys-color-surface-variant)] rounded-md"
                     >
                        <X size={20} />
                     </button>
                     <div>
                        <h2 className="text-2xl font-black text-[var(--md-sys-color-on-surface)] tracking-tight mb-2">Sugerir Melhoria 🚀</h2>
                        <p className="text-[var(--md-sys-color-on-surface-variant)] text-sm font-medium opacity-80 leading-relaxed">O CreatorOS está em constante evolução. Encontrou um bug ou tem uma ideia brilhante? Conta pra gente!</p>
                     </div>

                     <div className="space-y-4">
                        <div>
                           <label className="block text-[10px] font-black uppercase text-[var(--md-sys-color-primary)] mb-2 tracking-widest pl-1">Tipo de Feedback</label>
                           <select className="md-field font-bold cursor-pointer">
                              <option className="bg-[var(--md-sys-color-surface)]">Nova Funcionalidade</option>
                              <option className="bg-[var(--md-sys-color-surface)]">Reportar Bug (Erro)</option>
                              <option className="bg-[var(--md-sys-color-surface)]">Elogio</option>
                              <option className="bg-[var(--md-sys-color-surface)]">Outro</option>
                           </select>
                        </div>
                        <div>
                           <label className="block text-[10px] font-black uppercase text-[var(--md-sys-color-primary)] mb-2 tracking-widest pl-1">Descrição Detalhada</label>
                           <textarea 
                              className="w-full md-field min-h-[120px] resize-none leading-relaxed"
                              placeholder="Explique sua ideia ou insira detalhes do problema encontrado..."
                           />
                        </div>
                     </div>

                     <div className="flex gap-3 justify-end mt-2 bg-[var(--md-sys-color-surface-container-low)] -mx-8 -mb-8 p-6 rounded-b-[var(--md-sys-shape-corner-extra-large)] border-t border-[var(--md-sys-color-outline-variant)]">
                        <button 
                           onClick={() => setIsFeedbackModalOpen(false)}
                           className="md-button md-button-outlined"
                        >
                           Cancelar
                        </button>
                        <button 
                           onClick={() => {
                             alert("Obrigado pelo seu feedback! 🚀");
                             setIsFeedbackModalOpen(false);
                           }}
                           className="md-button md-button-filled flex items-center gap-2"
                        >
                           <Send size={16} /> Enviar Mensagem
                        </button>
                     </div>
                  </motion.div>
               </div>
            )}
            {/* REFERRAL MODAL */}
            {isReferralModalOpen && (
               <div className="fixed inset-0 z-[100] flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsReferralModalOpen(false)}></div>
                  <motion.div 
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="bg-[var(--md-sys-color-surface)] border border-[var(--md-sys-color-outline-variant)] p-8 rounded-[var(--md-sys-shape-corner-extra-large)] relative z-10 w-full max-w-md shadow-3 flex flex-col gap-6"
                  >
                     <button 
                        onClick={() => setIsReferralModalOpen(false)}
                        className="absolute right-4 top-4 text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] transition p-2 hover:bg-[var(--md-sys-color-surface-variant)] rounded-md"
                     >
                        <X size={20} />
                     </button>
                     <div className="text-center">
                        <div className="w-16 h-16 bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] rounded-md flex items-center justify-center mx-auto mb-4 shadow-1">
                          <Gift size={32} />
                        </div>
                        <h2 className="text-2xl font-black text-[var(--md-sys-color-on-surface)] tracking-tight mb-2">Indique e Ganhe 🎁</h2>
                        <p className="text-[var(--md-sys-color-on-surface-variant)] text-sm font-medium opacity-80 leading-relaxed px-4">Convide amigos para o CreatorOS. Quando eles assinarem um plano pago, ambos ganham 1 mês gratuito do <strong className="text-[var(--md-sys-color-primary)]">Plano Pro</strong>!</p>
                     </div>

                     <div className="space-y-2">
                        <label className="block text-[10px] font-black uppercase text-[var(--md-sys-color-primary)] tracking-widest pl-1">Seu link exclusivo</label>
                        <div className="flex gap-2">
                           <input 
                              type="text" 
                              readOnly 
                              value="https://creatoros.ai/invite/cpro_992x1"
                              className="w-full md-field font-mono text-xs opacity-70"
                           />
                           <button 
                              onClick={() => alert("Link de indicação copiado! Compartilhe com seus amigos. 🚀")}
                              className="md-button md-button-filled whitespace-nowrap !px-4"
                           >
                              Copiar
                           </button>
                        </div>
                     </div>

                     <div className="mt-2 text-center text-xs font-bold text-[var(--md-sys-color-on-surface-variant)] border-t border-[var(--md-sys-color-outline-variant)] pt-6 opacity-60">
                        Você já indicou <strong className="text-[var(--md-sys-color-primary)]">0 amigos</strong>.
                     </div>
                  </motion.div>
               </div>
            )}
        </main>
      </div>
    </div>
  );
}

// ---- Sub Componentes para Simular Funcionalidades (Páginas) ----

function DashboardTab() {
  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(['seguidores', 'visualizacoes', 'conteudos', 'ganhos']);

  const allMetrics = [
    { id: 'seguidores', label: 'Seguidores (+)', icon: Users, value: '14,025', status: '+12.5%', type: 'increase', desc: 'Aumentou 1,400 na semana' },
    { id: 'visualizacoes', label: 'Visualizações no período', icon: Play, value: '124.5K', status: '+34%', type: 'increase', desc: 'No período selecionado' },
    { id: 'conteudos', label: 'Conteúdos publicados', icon: FileText, value: '42', status: null, type: 'neutral', desc: 'Videos e fotos' },
    { id: 'horarios', label: 'Melhores horários', icon: Clock, value: '18:00 - 20:00', status: null, type: 'neutral', desc: 'Maior pico de alcance' },
    { id: 'tempo', label: 'Tempo de exibição (em horas)', icon: Clock, value: '3.240h', status: '-2%', type: 'decrease', desc: 'Média por espectador' },
    { id: 'ganhos', label: 'Ganhos estimados', icon: DollarSign, value: 'R$ 4.250,00', status: '+5%', type: 'increase', desc: 'AdSense e Monetização' },
  ];

  const handleToggleMetric = (id: string) => {
    if (selectedMetrics.includes(id)) {
      setSelectedMetrics(selectedMetrics.filter(m => m !== id));
    } else {
      if (selectedMetrics.length >= 4) {
         setSelectedMetrics([...selectedMetrics.slice(1), id]);
      } else {
         setSelectedMetrics([...selectedMetrics, id]);
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 w-full pb-12">
      {/* Grid de Métricas Customizável */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         {selectedMetrics.map(id => {
            const metric = allMetrics.find(m => m.id === id);
            if (!metric) return null;
            return (
              <Card 
                key={metric.id} 
                className="group relative"
                sx={{ 
                  p: 3, 
                  display: 'flex', 
                  flexDirection: 'column', 
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    boxShadow: 'var(--md-sys-elevation-2)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] rounded-md group-hover:bg-[var(--md-sys-color-primary)] group-hover:text-[var(--md-sys-color-on-primary)] transition-colors">
                    <metric.icon size={22} />
                  </div>
                  {metric.status && (
                    <Badge 
                      badgeContent={metric.status} 
                      sx={{ 
                        '& .MuiBadge-badge': { 
                          position: 'static', 
                          transform: 'none', 
                          fontSize: '10px', 
                          fontWeight: 700,
                          px: 1,
                          height: 20,
                          borderRadius: 999,
                          backgroundColor: metric.type === 'increase' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)',
                          color: metric.type === 'increase' ? '#2e7d32' : '#d32f2f',
                          border: 'none'
                        } 
                      }} 
                    />
                  )}
                </div>
                <Typography variant="caption" sx={{ color: 'var(--md-sys-color-on-surface-variant)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 0.5 }}>
                  {metric.label}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5, color: 'var(--md-sys-color-on-surface)' }}>
                  {metric.value}
                </Typography>
                <Typography variant="caption" sx={{ color: 'var(--md-sys-color-on-surface-variant)', opacity: 0.7 }}>
                  {metric.desc}
                </Typography>
              </Card>
            );
         })}
         
         {/* Add Card Button - MD3 FAB Style */}
         <Button
            onClick={() => setIsAddCardModalOpen(true)}
            variant="outlined"
            sx={{
              flexDirection: 'column',
              minHeight: 160,
              borderRadius: 'var(--md-sys-shape-corner-large)',
              border: '2px dashed var(--md-sys-color-outline)',
              backgroundColor: 'var(--md-sys-color-surface-variant)',
              color: 'var(--md-sys-color-on-surface-variant)',
              transition: 'all 0.3s',
              '&:hover': {
                backgroundColor: 'var(--md-sys-color-primary-container)',
                borderStyle: 'dashed',
                borderColor: 'var(--md-sys-color-primary)',
              }
            }}
         >
            <div className="w-12 h-12 rounded-md bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] flex items-center justify-center mb-3 shadow-md">
              <Plus size={24} />
            </div>
            <Typography variant="body2" sx={{ fontWeight: 700, textTransform: 'none' }}>Add Card</Typography>
         </Button>
      </div>

      {/* Layout Grid 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* GROWTH CHART */}
         <div className="lg:col-span-2 space-y-8">
            <Card sx={{ p: { xs: 3, md: 4 }, borderRadius: 'var(--md-sys-shape-corner-extra-large)', boxShadow: 'var(--md-sys-elevation-1)' }}>
               <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                  <h3 className="text-xl font-bold flex items-center gap-3 text-[var(--md-sys-color-on-surface)]">
                    <BarChart3 className="text-[var(--md-sys-color-primary)]" size={24}/> Gráfico de Crescimento
                  </h3>
                  <FormControl size="small" sx={{ minWidth: 160 }}>
                    <Select
                      defaultValue="visualizacoes"
                      sx={{ 
                        borderRadius: 2,
                        '& .MuiSelect-select': { py: 1, px: 2, fontSize: '0.875rem', fontWeight: 500 }
                      }}
                    >
                      <MenuItem value="visualizacoes">Visualizações</MenuItem>
                      <MenuItem value="seguidores">Seguidores</MenuItem>
                      <MenuItem value="tempo">Tempo de Exibição</MenuItem>
                      <MenuItem value="conteudos">Conteúdos Publicados</MenuItem>
                      <MenuItem value="ganhos">Ganhos</MenuItem>
                    </Select>
                  </FormControl>
               </div>
               
               <div className="h-80 w-full bg-[var(--md-sys-color-surface-variant)]/30 rounded-[var(--md-sys-shape-corner-large)] border border-[var(--md-sys-color-outline-variant)] flex items-end relative pb-10 pt-4 px-10 overflow-hidden">
                    <div className="absolute inset-0 flex flex-col justify-between pb-10 pt-4 px-10 pointer-events-none opacity-50">
                       {[100, 75, 50, 25, 0].map(val => (
                         <div key={val} className="w-full h-px border-t border-dashed border-[var(--md-sys-color-outline)] flex items-center relative">
                           <span className="absolute -left-10 text-[10px] text-[var(--md-sys-color-on-surface-variant)] font-bold tabular-nums">{val}K</span>
                         </div>
                       ))}
                    </div>

                    <div className="absolute inset-0 flex justify-between pb-10 pt-4 px-10 pointer-events-none">
                       {Array.from({length: 12}).map((_, i) => (
                         <div key={i} className="h-full w-px bg-white/5" />
                       ))}
                    </div>

                    <div className="w-full flex justify-between items-end h-[calc(100%-1rem)] z-10 gap-2 sm:gap-4">
                       {[30, 45, 35, 60, 50, 75, 65, 90, 85, 95, 80, 100].map((h, i) => (
                         <div key={i} className="flex-1 flex flex-col items-center group cursor-crosshair h-full justify-end">
                            <motion.div 
                               initial={{ height: 0 }}
                               animate={{ height: `${h}%` }}
                               transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                               className="w-full max-w-[24px] bg-[var(--md-sys-color-primary)] opacity-80 group-hover:opacity-100 transition-all rounded-t-[4px] relative shadow-sm" 
                            >
                               <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[var(--md-sys-color-surface-variant)] border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface-variant)] p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow-3 z-20 pointer-events-none scale-90 group-hover:scale-100 min-w-[80px] text-center">
                                 <p className="text-[10px] uppercase tracking-wider font-bold">Jan 2026</p>
                                 <p className="text-sm font-black tabular-nums">{h}.5K</p>
                                 <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[var(--md-sys-color-surface-variant)] rotate-45 border-r border-b border-[var(--md-sys-color-outline-variant)]"></div>
                               </div>
                            </motion.div>
                            <span className="text-[10px] text-[var(--md-sys-color-on-surface-variant)] mt-4 font-bold uppercase tracking-tighter opacity-60">
                              {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'][i]}
                            </span>
                         </div>
                       ))}
                    </div>
                 </div>
            </Card>

            <Dialog 
              open={isAddCardModalOpen} 
              onClose={() => setIsAddCardModalOpen(false)}
              PaperProps={{
                sx: { borderRadius: '24px', p: 1, backgroundColor: 'var(--md-sys-color-surface)' }
              }}
            >
               <DialogTitle>
                  <Typography variant="h6" sx={{ fontWeight: 900 }}>Métricas</Typography>
               </DialogTitle>
               <DialogContent>
                  <div className="space-y-2">
                     {allMetrics.map(m => (
                        <MenuItem 
                          key={m.id} 
                          onClick={() => handleToggleMetric(m.id)}
                          sx={{ 
                            p: 2, 
                            borderRadius: '12px',
                            backgroundColor: selectedMetrics.includes(m.id) ? 'var(--md-sys-color-primary-container)' : 'transparent',
                            mb: 1
                          }}
                        >
                           <Typography variant="body2" sx={{ fontWeight: 700 }}>{m.label}</Typography>
                        </MenuItem>
                     ))}
                  </div>
               </DialogContent>
               <DialogActions>
                  <Button onClick={() => setIsAddCardModalOpen(false)}>Pronto</Button>
               </DialogActions>
            </Dialog>

            {/* AI SUGGESTIONS */}
            <div className="bg-[var(--md-sys-color-surface-variant)] p-6 md:p-8 rounded-[var(--md-sys-shape-corner-extra-large)] border border-[var(--md-sys-color-outline-variant)]">
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-3 text-[var(--md-sys-color-on-surface-variant)]">
                     <Sparkles className="text-[var(--md-sys-color-primary)]" size={24}/> Inteligência
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-[var(--md-sys-color-surface)] p-6 rounded-[var(--md-sys-shape-corner-large)] flex gap-4 items-start shadow-1">
                       <Bot size={28} className="text-[var(--md-sys-color-primary)] shrink-0" />
                       <p className="text-sm text-[var(--md-sys-color-on-surface)]">Seu público prefere vídeos de 45 segundos.</p>
                    </div>
                  </div>
                </div>
            </div>
         </div>

         {/* RIGHT COLUMN - Prioridades, Analytics de Público e Calendário */}
         <div className="space-y-8">
            {/* DADOS DO PÚBLICO - MD3 Elevated Card */}
            <div className="bg-[var(--md-sys-color-surface)] p-6 md:p-8 rounded-[var(--md-sys-shape-corner-extra-large)] border border-[var(--md-sys-color-outline-variant)] shadow-1 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5 text-[var(--md-sys-color-primary)]">
                  <Globe size={180} />
               </div>
               <h3 className="text-xl font-bold flex items-center gap-3 mb-8 text-[var(--md-sys-color-on-surface)]">
                  <Users className="text-[var(--md-sys-color-primary)]" size={24}/> Dados do Público
               </h3>
               <div className="grid grid-cols-2 gap-y-8 gap-x-4 relative z-10">
                  <div>
                    <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider mb-1 font-bold opacity-70">Seguidores Totais</p>
                    <p className="text-2xl font-bold text-[var(--md-sys-color-on-surface)]">218.4K</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider mb-1 font-bold opacity-70">Principal Canal</p>
                    <p className="text-lg font-bold text-pink-600">Instagram</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider mb-1 font-bold opacity-70">Faixa Etária</p>
                    <p className="text-base font-bold text-[var(--md-sys-color-on-surface)]">25 - 34 anos <span className="text-xs font-medium text-[var(--md-sys-color-primary)] ml-1">(42%)</span></p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider mb-1 font-bold opacity-70">Engajamento</p>
                    <p className="text-base font-bold text-[var(--md-sys-color-on-surface)]">65% Mulheres</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider mb-1 font-bold opacity-70">Localização</p>
                    <p className="text-base font-bold text-[var(--md-sys-color-on-surface)]">São Paulo, Brasil <span className="text-xs font-medium text-[var(--md-sys-color-primary)] ml-1">(28%)</span></p>
                  </div>
                  <div className="col-span-2 bg-[var(--md-sys-color-secondary-container)] p-5 rounded-[var(--md-sys-shape-corner-medium)] mt-2 flex justify-between items-center">
                    <div>
                       <p className="text-[11px] text-[var(--md-sys-color-on-secondary-container)] uppercase tracking-widest font-bold opacity-70">Melhor Horário</p>
                       <p className="text-base font-bold text-[var(--md-sys-color-on-secondary-container)] mt-0.5">Terças às 18h00</p>
                    </div>
                    <Activity size={24} className="text-[var(--md-sys-color-on-secondary-container)] opacity-80" />
                  </div>
               </div>
            </div>

            {/* PRIORIDADES DO DIA - MD3 Card */}
            <div className="bg-[var(--md-sys-color-surface)] p-6 md:p-8 rounded-[var(--md-sys-shape-corner-extra-large)] border border-[var(--md-sys-color-outline-variant)] shadow-1">
                <h3 className="text-xl font-bold flex items-center gap-3 mb-8 text-[var(--md-sys-color-on-surface)]">
                   <Target className="text-[var(--md-sys-color-error)]" size={24}/> Prioridades
                </h3>
                <div className="space-y-4">
                   {/* MD3 Checkboxes */}
                   <label className="flex items-start gap-4 hover:bg-[var(--md-sys-color-surface-variant)] p-4 -mx-4 rounded-md cursor-pointer transition-colors group">
                      <input type="checkbox" className="accent-[var(--md-sys-color-primary)] w-5 h-5 mt-0.5 rounded-md border-[var(--md-sys-color-outline)]" />
                      <span className="text-sm font-medium text-[var(--md-sys-color-on-surface)] opacity-90 group-hover:opacity-100 italic line-clamp-2">Gravar b-rolls minimalistas para Shorts.</span>
                   </label>
                   <label className="flex items-start gap-4 hover:bg-[var(--md-sys-color-surface-variant)] p-4 -mx-4 rounded-md cursor-pointer transition-colors group">
                      <input type="checkbox" className="accent-[var(--md-sys-color-primary)] w-5 h-5 mt-0.5 rounded-md border-[var(--md-sys-color-outline)]" />
                      <span className="text-sm font-medium text-[var(--md-sys-color-on-surface)] opacity-90 group-hover:opacity-100 italic line-clamp-2">Agendar post no LinkedIn sobre consistência.</span>
                   </label>

                   <div className="pt-6 mt-6 border-t border-[var(--md-sys-color-outline-variant)]">
                      <p className="text-[11px] font-bold text-[var(--md-sys-color-primary)] uppercase tracking-widest mb-4 flex items-center gap-2">Ação Recomendada <Bot size={14}/></p>
                      <label className="flex items-start gap-4 bg-[var(--md-sys-color-primary-container)] p-4 rounded-md cursor-pointer hover:shadow-md transition-all">
                         <input type="checkbox" className="accent-[var(--md-sys-color-primary)] w-5 h-5 mt-0.5" />
                         <span className="text-sm font-bold text-[var(--md-sys-color-on-primary-container)]">Responder comentários do Insta (+15 alcance).</span>
                      </label>
                   </div>
                </div>
            </div>

            {/* MINI CALENDÁRIO SEMANA - MD3 Card */}
            <div className="bg-[var(--md-sys-color-surface)] p-6 md:p-8 rounded-[var(--md-sys-shape-corner-extra-large)] border border-[var(--md-sys-color-outline-variant)] shadow-1">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold flex items-center gap-3 text-[var(--md-sys-color-on-surface)]">
                     <Calendar className="text-[var(--md-sys-color-primary)]" size={24}/> Próximos 7 Dias
                  </h3>
                  <button className="md-button md-button-outlined !py-1.5 !px-4 text-xs font-bold uppercase tracking-widest">Ver Todos</button>
                </div>
                
                <div className="flex justify-between items-center w-full">
                  {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, idx) => {
                     const isToday = idx === 4; 
                     const hasPost = idx === 2 || idx === 4 || idx === 5 || idx === 6;
                     
                     return (
                       <div key={idx} className={`flex flex-col items-center gap-2 p-3 rounded-md cursor-pointer transition-all border ${isToday ? 'bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] border-transparent shadow-md scale-110 min-w-[42px]' : 'border-transparent hover:bg-[var(--md-sys-color-surface-variant)] opacity-70 hover:opacity-100'}`}>
                         <span className={`text-[10px] font-black ${isToday ? 'text-[var(--md-sys-color-on-primary)]' : 'text-[var(--md-sys-color-on-surface-variant)]'}`}>{day}</span>
                         <div className={`w-8 h-8 rounded-md flex items-center justify-center font-bold text-sm ${isToday ? 'bg-white/20' : 'bg-transparent text-[var(--md-sys-color-on-surface)]'}`}>
                           {10 + idx}
                         </div>
                         <div className={`w-1.5 h-1.5 rounded-md ${hasPost ? (isToday ? 'bg-[var(--md-sys-color-on-primary)]' : 'bg-[var(--md-sys-color-primary)]') : 'bg-transparent'}`}></div>
                       </div>
                     )
                  })}
                </div>
            </div>

         </div>
      </div>
    </div>
  );
}

function IdeiasTab() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [objetivo, setObjetivo] = useState("Viralizar");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const nichosOptions = [
    "Marketing Digital", "Finanças e Investimentos", "Empreendedorismo", 
    "Desenvolvimento Pessoal", "Saúde e Fitness", "Nutrição e Dieta", 
    "Moda e Estilo", "Beleza e Maquiagem", "Tecnologia", "Programação", 
    "Games e E-sports", "Maternidade e Relacionamentos", "Fotografia e Vídeo", 
    "Viagens", "Gastronomia", "Pet e Animais", "Humor e Comédia", 
    "Educação e Cursos", "Imóveis e Corretagem", "Design e Arte"
  ];

  const handleGenerate = () => {
    setIsLoading(true);
    // Simulando API
    setTimeout(() => {
      setResults([
        { id: 1, tag1: 'Hook Forte', tag2: 'TikTok', title: '"O erro de R$10.000 que todo iniciante comete"', hook: 'Se você tem menos de 30 anos e investe na poupança, você acabou de perder R$10 mil e eu vou provar em 60 segundos.', format: 'Face-to-camera acelerado com cortes dinâmicos e B-roll.' },
        { id: 2, tag1: 'Storytelling', tag2: 'Reels', title: '"Como eu saí do zero aos 100k em 3 meses"', hook: 'Todo mundo riu quando eu disse que ia viver de internet...', format: 'Voz de fundo com mini-vlog cinemático das conquistas.' },
        { id: 3, tag1: 'Lista', tag2: 'Shorts', title: '"3 Sites Secretos que parecem Ilegais"', hook: 'Pare de pagar por ferramentas caras. Esses 3 sites secretos vão fazer o trabalho de 10 pessoas por você.', format: 'Screen recording frenético apontando com o dedo.' },
        { id: 4, tag1: 'Polêmico', tag2: 'YouTube', title: '"A verdade suja sobre o mercado financeiro"', hook: 'Eu trabalhei 5 anos em um banco e hoje vou te contar o que eles não querem que você saiba.', format: 'Sentado num sofá escuro estilo documentário com luz dramática.' },
      ]);
      setIsLoading(false);
      setCurrentPage(1);
    }, 2500);
  };

  const handleDelete = (id: number) => {
    setResults(results.filter(r => r.id !== id));
  };

  const totalPages = Math.ceil(results.length / itemsPerPage);
  const currentResults = results.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Form Area */}
      <div className="lg:w-1/3 space-y-6 shrink-0">
         <div className="bg-[var(--md-sys-color-surface)] p-8 rounded-[var(--md-sys-shape-corner-extra-large)] border border-[var(--md-sys-color-outline-variant)] shadow-2">
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-1 text-[var(--md-sys-color-on-surface)]">Parâmetros</h2>
              <p className="text-sm text-[var(--md-sys-color-on-surface-variant)]">IA Estrategista em tempo real.</p>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold mb-2 text-[var(--md-sys-color-primary)] uppercase tracking-widest pl-1">Nicho de Conteúdo</label>
                <select className="w-full md-field focus:ring-0" defaultValue="">
                  <option value="" disabled>Selecione seu nicho...</option>
                  {nichosOptions.map((nicho, idx) => (
                    <option key={idx} value={nicho} className="bg-[var(--md-sys-color-surface)]">{nicho}</option>
                  ))}
                  <option value="outro">Outro</option>
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-bold mb-2 text-[var(--md-sys-color-primary)] uppercase tracking-widest pl-1">Canal de Distribuição</label>
                <select className="w-full md-field focus:ring-0">
                  <option value="youtube_longo">YouTube Longo</option>
                  <option value="tiktok">TikTok</option>
                  <option value="reels">Instagram Reels</option>
                  <option value="shorts">YouTube Shorts</option>
                </select>
              </div>

             <div>
                <label className="block text-xs font-bold mb-2 text-[var(--md-sys-color-primary)] uppercase tracking-widest pl-1">Objetivo da Campanha</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                   {['Alcance', 'Crescimento', 'Conversão', 'Engajamento', 'Autoridade', 'Conexão'].map((opt) => (
                    <button 
                      key={opt}
                      onClick={() => setObjetivo(opt)}
                      className={`py-2 px-3 rounded-md text-[11px] font-bold transition-all border ${objetivo === opt ? 'bg-[var(--md-sys-color-primary)] border-transparent text-[var(--md-sys-color-on-primary)] shadow-md' : 'bg-transparent border-[var(--md-sys-color-outline)] text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-variant)]'}`}
                    >{opt}</button>
                  ))}
                </div>
              </div>

             <div>
               <label className="block text-xs font-bold mb-2 text-[var(--md-sys-color-primary)] uppercase tracking-widest pl-1">Tom de Voz (Opcional)</label>
               <input type="text" placeholder="Ex: Humorístico, Polêmico..." className="w-full md-field focus:ring-0" />
             </div>
             
             <div className="pt-4">
               <button 
                 onClick={handleGenerate}
                 disabled={isLoading}
                 className="w-full md-button md-button-filled !py-4 shadow-2 !rounded-md"
               >
                 {isLoading ? <Loader2 size={22} className="animate-spin" /> : <Sparkles size={22}/>}
                 <span className="text-base">{isLoading ? 'Processando dados...' : 'Gerar Ideias Virais'}</span>
               </button>
             </div>
           </div>
         </div>
      </div>

      {/* Results Area */}
      <div className="lg:w-2/3 space-y-4">
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--md-sys-color-on-surface-variant)] opacity-70">Resultados da IA</h3>
           {results.length > 0 && <span className="px-3 py-1 bg-[var(--md-sys-color-secondary-container)] rounded-md text-[10px] font-black text-[var(--md-sys-color-on-secondary-container)] uppercase">{results.length} Ideas</span>}
        </div>
        
        <div className="space-y-4">
          {isLoading && (
            <div className="bg-[var(--md-sys-color-surface)] p-12 rounded-[var(--md-sys-shape-corner-extra-large)] border border-[var(--md-sys-color-outline-variant)] animate-pulse min-h-[300px] flex items-center justify-center">
               <div className="text-center flex flex-col items-center">
                 <Loader2 size={40} className="animate-spin text-[var(--md-sys-color-primary)] mb-4" />
                 <p className="font-bold text-[var(--md-sys-color-on-surface)]">Mapeando tendências virais...</p>
                 <p className="text-xs mt-2 text-[var(--md-sys-color-on-surface-variant)]">Processando mais de 5.000 referências.</p>
               </div>
            </div>
          )}

          {!isLoading && results.length === 0 && (
            <div className="bg-[var(--md-sys-color-surface)] p-12 rounded-[var(--md-sys-shape-corner-extra-large)] border border-dashed border-[var(--md-sys-color-outline)] min-h-[300px] flex flex-col items-center justify-center text-center">
               <Bot size={56} className="text-[var(--md-sys-color-on-surface-variant)] mb-4 opacity-20" />
               <p className="text-[var(--md-sys-color-on-surface-variant)] font-bold">Inicie sua estratégia</p>
               <p className="text-[var(--md-sys-color-on-surface-variant)] text-xs mt-1 opacity-70">Configure os parâmetros e peça para a IA gerar.</p>
            </div>
          )}

          {!isLoading && currentResults.map(res => (
            <div key={res.id} className="bg-[var(--md-sys-color-surface)] p-6 md:p-8 rounded-[var(--md-sys-shape-corner-extra-large)] border border-[var(--md-sys-color-outline-variant)] shadow-1 hover:shadow-2 transition-all group relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-16 bg-[var(--md-sys-color-surface-variant)] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center border-l border-[var(--md-sys-color-outline-variant)] gap-3">
                 <button onClick={() => alert("Editando Idea: " + res.id)} className="p-3 bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-primary)] hover:text-white rounded-md transition-all shadow-sm" title="Editar"><Edit2 size={18} /></button>
                 <button onClick={() => handleDelete(res.id)} className="p-3 bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-error)] hover:bg-[var(--md-sys-color-error)] hover:text-white rounded-md transition-all shadow-sm" title="Excluir"><Trash2 size={18} /></button>
              </div>

              <div className="pr-16">
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 rounded-md bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] text-[10px] font-bold uppercase tracking-widest">{res.tag1}</span>
                  <span className="px-3 py-1 rounded-md bg-[var(--md-sys-color-surface-variant)] text-[var(--md-sys-color-on-surface-variant)] text-[10px] font-bold uppercase tracking-widest">{res.tag2}</span>
                </div>
                <h4 className="text-xl font-bold mb-3 text-[var(--md-sys-color-on-surface)]">{res.title}</h4>
                <p className="text-[var(--md-sys-color-on-surface-variant)] text-sm mb-5 leading-relaxed">
                  <span className="font-bold text-[var(--md-sys-color-primary)]">Gancho:</span> {res.hook}
                </p>
                <div className="text-[var(--md-sys-color-on-surface-variant)] text-sm border-t border-[var(--md-sys-color-outline-variant)] pt-5 mb-6 opacity-80">
                  <span className="font-bold">Formato:</span> {res.format}
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <button className="md-button md-button-filled !px-6">
                    <FileText size={18} className="mr-2" /> Criar Roteiro
                  </button>
                  <button onClick={() => alert("Ideia salva!")} className="md-button md-button-outlined !px-6">
                    <Save size={18} className="mr-2" /> Salvar
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Paginator */}
          {!isLoading && totalPages > 1 && (
            <div className="flex items-center justify-between pt-8 mt-6 border-t border-[var(--md-sys-color-outline-variant)]">
              <span className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] font-bold uppercase tracking-widest opacity-70">
                Página {currentPage} de {totalPages}
              </span>
              <div className="flex gap-4">
                 <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="md-button md-button-text !px-4 disabled:opacity-30"
                 >Anterior</button>
                 <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="md-button md-button-outlined !px-6 disabled:opacity-30"
                 >Próxima</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RoteirosTab({ onOpenManual }: any) {
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const handleGenerate = () => {
    setIsLoading(true);
    // Simulating API generation
    setTimeout(() => {
      setIsGenerated(true);
      setIsLoading(false);
    }, 2500);
  };

  const handleSave = () => {
    alert("✅ Roteiro salvo na Biblioteca com sucesso!");
  };

  return (
    <div className="h-full flex flex-col pt-4 relative">
       <div className="absolute top-8 left-8 z-20">
          <button 
            onClick={onOpenManual}
            className="md-button md-button-outlined !bg-[var(--md-sys-color-surface)] !px-4 shadow-1 hover:shadow-2"
            title="Escrever Manualmente"
          >
             <Edit2 size={18} className="mr-2" />
             <span className="text-xs font-bold uppercase tracking-widest">Editor Livre</span>
          </button>
       </div>
       <div className="bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] flex-1 rounded-[var(--md-sys-shape-corner-extra-large)] flex shadow-2 overflow-hidden min-h-[750px]">
          {/* Editor Sidebar */}
          <div className="w-80 border-r border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] p-8 space-y-6 flex flex-col items-stretch shrink-0">
            <div>
              <label className="block text-xs font-bold text-[var(--md-sys-color-primary)] uppercase tracking-widest pl-1 mb-2">Ideia Base</label>
              <textarea 
                className="w-full md-field focus:ring-0 h-28"
                defaultValue={"Como comecei do zero em 2026 e atingi 10k seguidores em 2 meses."}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--md-sys-color-primary)] uppercase tracking-widest pl-1 mb-2">Estilo & Duração</label>
              <div className="space-y-3">
                <select className="w-full md-field focus:ring-0">
                  <option>Storytelling</option>
                  <option>Educativo</option>
                  <option>Motivacional</option>
                </select>
                <select className="w-full md-field focus:ring-0">
                  <option>Vídeo Curto (1min)</option>
                  <option>Vídeo Denso (10min)</option>
                </select>
              </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full md-button md-button-filled shadow-1 disabled:opacity-30"
            >
                 {isLoading ? <Loader2 size={18} className="animate-spin mr-2" /> : <Bot size={18} className="mr-2" />}
                 {isLoading ? "Processando..." : "Gerar Estrutura"}
            </button>
            
            <div className="pt-6 border-t border-[var(--md-sys-color-outline-variant)] mt-auto">
              <p className="text-[10px] text-[var(--md-sys-color-on-surface-variant)] text-center font-medium leading-relaxed opacity-70">
                A IA do CreatorOS utiliza frames de retenção avançada para maximizar seus resultados.
              </p>
            </div>
          </div>

          {/* Editor Main */}
          <div className="flex-1 bg-[var(--md-sys-color-surface-container-high)] p-8 overflow-y-auto">
             {isLoading ? (
                <div className="w-full h-full flex flex-col items-center justify-center">
                   <Loader2 size={48} className="animate-spin text-[var(--md-sys-color-primary)] mb-6" />
                   <p className="font-bold text-xl text-[var(--md-sys-color-on-surface)]">Tecendo o roteiro...</p>
                   <p className="text-sm mt-2 text-[var(--md-sys-color-on-surface-variant)]">Aplicando hooks psicológicos de alta retenção.</p>
                </div>
             ) : !isGenerated ? (
                <div className="w-full h-full flex flex-col items-center justify-center text-center opacity-60">
                   <FileText size={64} className="text-[var(--md-sys-color-on-surface-variant)] mb-4" />
                   <p className="text-[var(--md-sys-color-on-surface)] font-bold text-lg">Workshop de Roteiro</p>
                   <p className="text-[var(--md-sys-color-on-surface-variant)] text-sm mt-1 max-w-xs">Configure os parâmetros e veja a estrutura ser montada automaticamente.</p>
                </div>
             ) : (
                <div className="w-full max-w-3xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-16">
                   <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                     <div className="flex-1">
                        <input 
                          type="text" 
                          defaultValue="O plano para 10k seguidores (Storytelling)" 
                          className="w-full bg-transparent border-none text-3xl font-bold focus:outline-none text-[var(--md-sys-color-on-surface)] placeholder-[var(--md-sys-color-outline-variant)]"
                        />
                        <div className="flex gap-2 mt-2">
                           <span className="px-2 py-0.5 rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] text-[10px] font-bold uppercase tracking-widest">Storytelling</span>
                           <span className="px-2 py-0.5 rounded-full bg-[var(--md-sys-color-surface-variant)] text-[var(--md-sys-color-on-surface-variant)] text-[10px] font-bold uppercase tracking-widest">60 Segundos</span>
                        </div>
                     </div>
                     <button 
                        onClick={handleSave}
                        className="md-button md-button-tonal shadow-1"
                     >
                        <Save size={18} className="mr-2" /> Salvar Projeto
                     </button>
                   </div>
                   
                   <div className="space-y-8 mt-4">
                      {/* Block 1: GANCHO */}
                      <div className="group relative bg-[var(--md-sys-color-surface)] p-6 rounded-[var(--md-sys-shape-corner-large)] shadow-1 border-l-4 border-[var(--md-sys-color-primary)]">
                         <span className="absolute -top-3 left-6 text-[10px] bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">Gancho (0-3s)</span>
                         <textarea 
                           className="w-full bg-transparent border-none focus:outline-none rounded-lg p-1 resize-none text-xl text-[var(--md-sys-color-on-surface)] font-medium leading-relaxed"
                           defaultValue={'"Foi exatamente assim que eu saí de zero para 10 mil seguidores em apenas dois meses, sem saber dançar e sem nenhum equipamento profissional."'}
                         />
                         <div className="mt-4 flex items-center gap-2 text-xs text-[var(--md-sys-color-primary)] font-bold bg-[var(--md-sys-color-primary-container)]/30 p-2 rounded-lg border border-[var(--md-sys-color-primary)]/10">
                            <Video size={14} /> 
                            <span>Visual: B-roll mostrando crescimento acelerado no analytics.</span>
                         </div>
                      </div>

                      {/* Block 2: INTRODUÇÃO */}
                      <div className="group relative bg-[var(--md-sys-color-surface)] p-6 rounded-[var(--md-sys-shape-corner-large)] shadow-1 border-l-4 border-[var(--md-sys-color-secondary)]">
                         <span className="absolute -top-3 left-6 text-[10px] bg-[var(--md-sys-color-secondary)] text-[var(--md-sys-color-on-secondary)] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">Introdução (3-10s)</span>
                         <textarea 
                           className="w-full h-24 bg-transparent border-none focus:outline-none rounded-lg p-1 resize-none text-[var(--md-sys-color-on-surface-variant)] leading-relaxed"
                           defaultValue={'Eu sei que parece mentira, principalmente hoje em dia com o algoritmo tão saturado. Mas existe um único padrão que todos os criadores gringos de sucesso usam, e eu vou te entregar ele mastigado agora.'}
                         />
                      </div>
                      
                      {/* Block 3: DESENVOLVIMENTO */}
                      <div className="group relative bg-[var(--md-sys-color-surface)] p-6 rounded-[var(--md-sys-shape-corner-large)] shadow-1 border-l-4 border-[var(--md-sys-color-outline)]">
                         <span className="absolute -top-3 left-6 text-[10px] bg-[var(--md-sys-color-outline)] text-[var(--md-sys-color-on-surface)] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">Desenvolvimento</span>
                         <textarea 
                           className="w-full h-40 bg-transparent border-none focus:outline-none rounded-lg p-1 resize-none text-[var(--md-sys-color-on-surface-variant)] leading-relaxed"
                           defaultValue={'O primeiro passo foi ignorar todas as trends de música. O que eu fiz foi focar 100% nas dores do meu público-alvo.\n\nEu abri os comentários dos vídeos grandes do meu nicho e listei as 5 maiores dúvidas. No primeiro vídeo que eu respondi uma delas... boom.'}
                         />
                         <div className="mt-4 text-[11px] text-[var(--md-sys-color-tertiary)] font-bold bg-[var(--md-sys-color-tertiary-container)]/20 px-4 py-2 rounded-full border border-[var(--md-sys-color-tertiary)]/20 inline-flex items-center gap-2">
                            <Sparkles size={14} /> Dica: Mantenha frases curtas para dar ritmo na edição.
                         </div>
                      </div>

                      {/* Block 4: FECHAMENTO */}
                      <div className="group relative bg-[var(--md-sys-color-surface)] p-6 rounded-[var(--md-sys-shape-corner-large)] shadow-1 border-l-4 border-[var(--md-sys-color-error)]">
                         <span className="absolute -top-3 left-6 text-[10px] bg-[var(--md-sys-color-error)] text-[var(--md-sys-color-on-error)] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">Fechamento (CTA)</span>
                         <textarea 
                           className="w-full h-20 bg-transparent border-none focus:outline-none rounded-lg p-1 resize-none text-[var(--md-sys-color-on-surface)] leading-relaxed font-bold"
                           defaultValue={'Se você quer a lista completa dos ganchos que eu usei nessa estratégia, já salva esse vídeo e me segue pra não perder o próximo passo.'}
                         ></textarea>
                      </div>
                   </div>
                </div>
             )}
          </div>
       </div>
    </div>
  );
}

function TodoTab({ tasks, onMoveTask, onOpenModal }: any) {
  const columns = [
    { title: 'Ideias', color: 'var(--md-sys-color-primary)' },
    { title: 'Para fazer', color: 'var(--md-sys-color-tertiary)' },
    { title: 'Em progresso', color: 'var(--md-sys-color-secondary)' },
    { title: 'Feito', color: 'var(--md-sys-color-error)' },
  ];

  const onDragStart = (e: React.DragEvent, taskId: number) => {
    e.dataTransfer.setData("taskId", taskId.toString());
  };

  const onDrop = (e: React.DragEvent, status: string) => {
    const taskId = parseInt(e.dataTransfer.getData("taskId"));
    onMoveTask(taskId, status);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="w-full flex-1 h-full min-h-[600px] pb-8 pt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 h-full gap-6">
        {columns.map((col, idx) => {
          const colTasks = tasks.filter((t: any) => t.status === col.title);
          return (
            <div 
              key={idx} 
              className="flex flex-col h-full space-y-4"
              onDragOver={onDragOver}
              onDrop={(e) => onDrop(e, col.title)}
            >
              <div className="flex items-center justify-between px-3">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.color }}></div>
                  <h3 className="font-bold text-xs text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-[0.15em] opacity-80">{col.title}</h3>
                  <span className="text-[10px] bg-[var(--md-sys-color-primary-container)] px-2 py-0.5 rounded-full text-[var(--md-sys-color-on-primary-container)] font-black">{colTasks.length}</span>
                </div>
                <button className="text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-variant)] p-1.5 rounded-full transition-colors"><MoreVertical size={16} /></button>
              </div>

              <div className="flex-1 bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] rounded-[var(--md-sys-shape-corner-large)] p-3 space-y-4 min-h-[450px] overflow-y-auto custom-scrollbar shadow-1">
                <button 
                  onClick={() => onOpenModal(col.title)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[var(--md-sys-shape-corner-medium)] text-xs font-bold text-[var(--md-sys-color-on-surface-variant)] border border-dashed border-[var(--md-sys-color-outline)] hover:border-[var(--md-sys-color-primary)] hover:bg-[var(--md-sys-color-primary-container)]/10 transition-all group"
                >
                  <Plus size={16} className="text-[var(--md-sys-color-primary)]" /> 
                  <span className="uppercase tracking-widest text-[11px]">Nova Ideia</span>
                </button>

                {colTasks.length === 0 ? (
                  <div className="h-48 flex flex-col items-center justify-center opacity-30 pointer-events-none">
                    <Archive size={40} className="mb-3 text-[var(--md-sys-color-on-surface-variant)]" />
                    <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--md-sys-color-on-surface-variant)]">Nenhum Card</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {colTasks.map((task: any) => (
                      <div 
                        key={task.id} 
                        draggable
                        onDragStart={(e) => onDragStart(e, task.id)}
                        className="bg-[var(--md-sys-color-surface)] border border-[var(--md-sys-color-outline-variant)] p-4 rounded-[var(--md-sys-shape-corner-medium)] shadow-1 hover:shadow-2 transition-all group cursor-grab active:cursor-grabbing active:scale-[0.98]"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-primary)] transition-colors leading-tight">{task.title}</h4>
                          <button className="text-[var(--md-sys-color-on-surface-variant)] opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full"><MoreVertical size={14} /></button>
                        </div>
                        {task.description && (
                          <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] line-clamp-2 mb-4 opacity-80 leading-relaxed font-medium">{task.description}</p>
                        )}
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-[var(--md-sys-color-outline-variant)]/50">
                          <div className="flex -space-x-1.5">
                             <div className="w-5 h-5 rounded-full bg-[var(--md-sys-color-secondary-container)] flex items-center justify-center text-[8px] font-bold text-[var(--md-sys-color-on-secondary-container)] border border-[var(--md-sys-color-surface)]">CR</div>
                          </div>
                          <span className="text-[9px] text-[var(--md-sys-color-on-surface-variant)] font-black px-2 py-0.5 rounded bg-[var(--md-sys-color-surface-variant)] uppercase tracking-wider">{task.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DesignTab() {
  return (
    <div className="w-full h-full min-h-[700px] flex flex-col lg:flex-row gap-8 pt-4">
       <div className="flex-1 bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] rounded-[var(--md-sys-shape-corner-extra-large)] flex flex-col relative overflow-hidden shadow-2">
          <div className="p-4 border-b border-[var(--md-sys-color-outline-variant)] flex justify-between items-center bg-[var(--md-sys-color-surface-container-high)]">
             <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 text-sm font-bold text-[var(--md-sys-color-on-surface)] border-r border-[var(--md-sys-color-outline-variant)] pr-6">
                   <Monitor size={18} className="text-[var(--md-sys-color-primary)]" /> 
                   <span className="uppercase tracking-[0.1em]">Estúdio Design</span>
                </div>
                <div className="flex gap-1.5">
                   <button className="md-button-icon hover:bg-[var(--md-sys-color-surface-variant)] p-2 rounded-lg transition-colors"><ImageIcon size={18} /></button>
                   <button className="md-button-icon hover:bg-[var(--md-sys-color-surface-variant)] p-2 rounded-lg transition-colors"><LayoutTemplate size={18} /></button>
                   <button className="md-button-icon hover:bg-[var(--md-sys-color-surface-variant)] p-2 rounded-lg transition-colors font-black text-sm w-9 h-9 flex items-center justify-center">T</button>
                </div>
             </div>
             <div className="flex gap-2">
                <button className="md-button md-button-text !px-4 !h-10">
                   <Upload size={16} className="mr-2" /> Importar
                </button>
                <button className="md-button md-button-filled !px-6 !h-10 shadow-1">
                   <Download size={16} className="mr-2" /> Exportar Post
                </button>
             </div>
          </div>
          <div className="flex-1 bg-[var(--md-sys-color-surface-container-lowest)] flex items-center justify-center relative p-12">
             {/* Mock Canvas */}
             <div className="w-full max-w-[450px] aspect-square bg-[var(--md-sys-color-surface)] shadow-3 border border-[var(--md-sys-color-outline-variant)] flex flex-col items-center justify-center group relative overflow-hidden rounded-sm">
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--md-sys-color-primary)]/10 to-transparent opacity-40"></div>
                <ImageIcon size={64} className="text-[var(--md-sys-color-on-surface-variant)]/10 mb-4 group-hover:scale-110 transition-transform duration-700" />
                <p className="text-[var(--md-sys-color-on-surface-variant)] font-bold text-sm opacity-60">Prévia do Criativo</p>
                <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-[var(--md-sys-color-surface-variant)]/80 px-2 py-1 rounded-full border border-[var(--md-sys-color-outline-variant)]/30 backdrop-blur-sm">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                   <span className="text-[8px] font-black uppercase tracking-widest opacity-70">Salvo</span>
                </div>
             </div>
          </div>
       </div>
       
       <div className="w-full lg:w-80 space-y-6">
          <div className="bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] rounded-[var(--md-sys-shape-corner-large)] p-6 shadow-1">
             <h3 className="text-xs font-bold text-[var(--md-sys-color-on-surface-variant)] mb-4 uppercase tracking-[0.15em] opacity-70">Templates Exclusivos</h3>
             <div className="grid grid-cols-2 gap-3">
                {[1, 2, 3, 4].map(i => (
                   <div key={i} className="aspect-[4/5] bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] rounded-lg hover:border-[var(--md-sys-color-primary)] transition-all cursor-pointer overflow-hidden relative group shadow-sm">
                      <div className="absolute inset-0 bg-[var(--md-sys-color-primary)]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                   </div>
                ))}
             </div>
          </div>
          <div className="bg-[var(--md-sys-color-tertiary-container)] border border-[var(--md-sys-color-tertiary)]/20 rounded-[var(--md-sys-shape-corner-large)] p-6 shadow-sm">
             <h3 className="text-xs font-bold text-[var(--md-sys-color-on-tertiary-container)] mb-2 uppercase tracking-[0.1em] flex items-center gap-2">
                <Sparkles size={16} /> IA Generativa
             </h3>
             <p className="text-[11px] text-[var(--md-sys-color-on-tertiary-container)] opacity-80 leading-relaxed font-medium mb-4">
                 Em breve você poderá automatizar a criação visual baseada nos seus roteiros aprovados.
              </p>
              <button 
                onClick={() => alert("🔔 Você será notificado assim que esta página for lançada!")}
                className="w-full bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)] py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-[var(--md-sys-color-tertiary)]/80 transition-all"
              >
                Receber Notificação
              </button>
          </div>
       </div>
    </div>
  );
}

function BibliotecaTab() {
  const [filter, setFilter] = useState('roteiro');
  const [category, setCategory] = useState('rascunho');

  const menu = [
    { id: 'rascunho', icon: FileSearch, label: 'Rascunhos' },
    { id: 'finalizado', icon: CheckCircle, label: 'Finalizados' },
    { id: 'postado', icon: History, label: 'Postados' },
  ];

  return (
    <div className="w-full h-full min-h-[700px] flex flex-col lg:flex-row gap-8 pt-4">
       <div className="w-full lg:w-72 bg-[var(--md-sys-color-surface-container)] border border-[var(--md-sys-color-outline-variant)] rounded-[var(--md-sys-shape-corner-extra-large)] p-6 flex flex-col shrink-0 shadow-1">
          <div className="space-y-2 mb-8">
             <h3 className="text-xs font-bold text-[var(--md-sys-color-primary)] uppercase tracking-[0.2em] pl-4 mb-4 opacity-70">Categorias</h3>
             {menu.map(item => (
                <button 
                  key={item.id}
                  onClick={() => setCategory(item.id)}
                  className={`w-full flex items-center gap-4 px-5 py-3 rounded-full text-sm font-bold transition-all ${category === item.id ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] shadow-sm' : 'text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-variant)]'}`}
                >
                   <item.icon size={18} /> {item.label}
                </button>
             ))}
          </div>

          <div className="mt-auto pt-6 border-t border-[var(--md-sys-color-outline-variant)]">
             <div className="flex justify-between items-center mb-3 px-2">
                <span className="text-[10px] text-[var(--md-sys-color-on-surface-variant)] font-black uppercase tracking-widest opacity-60">Armazenamento</span>
                <span className="text-[10px] text-[var(--md-sys-color-on-surface)] font-black">2.4 / 10 GB</span>
             </div>
             <div className="w-full h-2 bg-[var(--md-sys-color-surface-container-highest)] rounded-full overflow-hidden border border-[var(--md-sys-color-outline-variant)]/30">
                <div className="h-full bg-[var(--md-sys-color-primary)] w-[24%] rounded-full" />
             </div>
             <button className="md-button md-button-text !w-full !mt-4 !justify-start !px-2">
                <span className="text-[10px] font-black uppercase tracking-[0.1em]">Aumentar Espaço</span>
             </button>
          </div>
       </div>

       <div className="flex-1 space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
             <h2 className="text-2xl font-bold flex items-center gap-4 text-[var(--md-sys-color-on-surface)]">
                <FolderHeart className="text-[var(--md-sys-color-primary)]" size={28} /> 
                Biblioteca
             </h2>
             <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                   <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--md-sys-color-on-surface-variant)]" />
                   <input type="text" placeholder="Buscar conteúdo..." className="w-full md-field !pl-12 !h-11 !text-xs !rounded-full" />
                </div>
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface)] rounded-full px-5 h-11 text-xs font-bold focus:outline-none cursor-pointer hover:bg-[var(--md-sys-color-surface-container-highest)] transition-colors"
                >
                   <option value="roteiro" className="bg-[var(--md-sys-color-surface-container)]">Roteiros</option>
                   <option value="design" className="bg-[var(--md-sys-color-surface-container)]">Designs</option>
                   <option value="video" className="bg-[var(--md-sys-color-surface-container)]">Vídeos</option>
                   <option value="ideia" className="bg-[var(--md-sys-color-surface-container)]">Ideias</option>
                </select>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
             {[1, 2, 3].map(i => (
                <div key={i} className="bg-[var(--md-sys-color-surface)] border border-[var(--md-sys-color-outline-variant)] p-6 rounded-[var(--md-sys-shape-corner-large)] hover:shadow-2 transition-all group relative overflow-hidden shadow-1">
                   <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-[var(--md-sys-color-secondary-container)] rounded-[var(--md-sys-shape-corner-medium)] text-[var(--md-sys-color-on-secondary-container)] shadow-sm">
                         {filter === 'roteiro' ? <FileText size={24} /> : filter === 'video' ? <Video size={24} /> : <ImageIcon size={24} />}
                      </div>
                      <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="p-2.5 bg-[var(--md-sys-color-surface-variant)] hover:bg-[var(--md-sys-color-primary)] hover:text-white rounded-full transition-all text-[var(--md-sys-color-on-surface-variant)]"><Edit2 size={16} /></button>
                         <button className="p-2.5 bg-[var(--md-sys-color-surface-variant)] hover:bg-[var(--md-sys-color-error)] hover:text-white rounded-full transition-all text-[var(--md-sys-color-error)]"><Trash2 size={16} /></button>
                      </div>
                   </div>
                   <h4 className="font-bold text-lg text-[var(--md-sys-color-on-surface)] mb-2 group-hover:text-[var(--md-sys-color-primary)] transition-colors leading-tight">Título Estratégico #{i}</h4>
                   <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] line-clamp-2 opacity-80 leading-relaxed font-medium">Conteúdo planejado com foco em engajamento e retenção de base.</p>
                   <div className="mt-6 pt-5 border-t border-[var(--md-sys-color-outline-variant)]/30 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-widest opacity-60">Mar 12, 2026</span>
                      <span className="px-2 py-0.5 text-[9px] font-black bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] rounded uppercase tracking-[0.1em]">Pendente</span>
                   </div>
                </div>
             ))}
             <button className="border-2 border-dashed border-[var(--md-sys-color-outline)] rounded-[var(--md-sys-shape-corner-large)] flex flex-col items-center justify-center p-8 text-[var(--md-sys-color-on-surface-variant)] hover:border-[var(--md-sys-color-primary)] hover:bg-[var(--md-sys-color-primary-container)]/10 transition-all group shadow-sm bg-transparent">
                <Plus size={32} className="mb-3 text-[var(--md-sys-color-primary)] opacity-40 group-hover:opacity-100 transition-opacity" />
                <span className="text-xs font-bold uppercase tracking-widest">Novo Conteúdo</span>
             </button>
          </div>
       </div>
    </div>
  );
}

function RoadmapTab() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 pt-4 px-4">
       <div className="bg-[var(--md-sys-color-surface-container)] p-8 md:p-14 rounded-[var(--md-sys-shape-corner-extra-large)] border border-[var(--md-sys-color-outline-variant)] shadow-2 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Map size={240} className="text-[var(--md-sys-color-primary)]" />
         </div>
         <div className="relative z-10">
            <h2 className="text-4xl font-black mb-4 text-[var(--md-sys-color-on-surface)] tracking-tight">Próximos Passos</h2>
            <p className="text-[var(--md-sys-color-on-surface-variant)] max-w-2xl text-lg leading-relaxed opacity-80">
              Acompanhe a jornada evolutiva do CreatorOS. Sua voz molda nossas prioridades. Vote nas funcionalidades que deseja ver em breve.
            </p>
         </div>
         
         <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Lançado */}
            <div className="space-y-6">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-3 h-3 rounded-full bg-[var(--md-sys-color-tertiary)] shadow-sm"></div>
                 <h3 className="text-xl font-black text-[var(--md-sys-color-tertiary)] uppercase tracking-widest">Lançado</h3>
               </div>
               
               <div className="bg-[var(--md-sys-color-surface)] border border-[var(--md-sys-color-outline-variant)] p-6 rounded-[var(--md-sys-shape-corner-large)] shadow-1 hover:shadow-2 transition-all">
                 <h4 className="font-bold text-[var(--md-sys-color-on-surface)] mb-2">Editor Estratégico 2.0</h4>
                 <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] leading-relaxed font-medium opacity-80">Gerador inteligente com marcação de blocos dinâmicos e exportação de templates validados.</p>
               </div>
            </div>

            {/* Em Desenvolvimento */}
            <div className="space-y-6">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-4 h-4 rounded-full bg-[var(--md-sys-color-primary)] shadow-[0_0_12px_rgba(var(--md-sys-color-primary-rgb),0.4)] animate-pulse"></div>
                 <h3 className="text-xl font-black text-[var(--md-sys-color-primary)] uppercase tracking-widest">Ativo</h3>
               </div>
               
               <div className="bg-[var(--md-sys-color-primary-container)] border border-[var(--md-sys-color-primary)]/20 p-6 rounded-[var(--md-sys-shape-corner-large)] relative hover:shadow-2 transition-all cursor-pointer shadow-1 group">
                 <span className="absolute -top-3 right-6 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Novidade</span>
                 <h4 className="font-bold text-[var(--md-sys-color-on-primary-container)] mb-2">Analytics Unificado</h4>
                 <p className="text-xs text-[var(--md-sys-color-on-primary-container-variant)] leading-relaxed font-medium opacity-90">Dashboard centralizado mostrando a performance simultânea das suas principais redes sociais.</p>
               </div>

               <div className="bg-[var(--md-sys-color-surface)] border border-[var(--md-sys-color-outline-variant)] p-6 rounded-[var(--md-sys-shape-corner-large)] shadow-1 opacity-80">
                 <h4 className="font-bold text-[var(--md-sys-color-on-surface)] mb-2">Ideias V2 Engine</h4>
                 <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] leading-relaxed font-medium">Integração do motor de pesquisa em tempo real com as trends globais do TikTok e Reels.</p>
               </div>
            </div>

            {/* Planejado */}
            <div className="space-y-6">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-3 h-3 rounded-full bg-[var(--md-sys-color-outline)] opacity-40"></div>
                 <h3 className="text-xl font-black text-[var(--md-sys-color-on-surface-variant)] opacity-40 uppercase tracking-widest">Backlog</h3>
               </div>
               
               <div className="bg-[var(--md-sys-color-surface-container-high)] border border-dashed border-[var(--md-sys-color-outline)] p-6 rounded-[var(--md-sys-shape-corner-large)] hover:border-[var(--md-sys-color-primary)] transition-all cursor-pointer group shadow-sm bg-opacity-50">
                 <div className="flex justify-between items-center mb-3">
                   <h4 className="font-bold text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-primary)] transition-colors">Agente de Resposta</h4>
                   <button className="md-button md-button-tonal !px-3 !py-1 !h-8 !rounded-full text-[10px] !font-black !gap-1 shadow-sm">
                      <Heart size={10} className="fill-current" /> 24
                   </button>
                 </div>
                 <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] leading-relaxed font-medium opacity-70">IA treinada na sua voz para responder directs e comentários com máxima conversão.</p>
               </div>
               
               <div className="bg-[var(--md-sys-color-surface-container-high)] border border-dashed border-[var(--md-sys-color-outline)] p-6 rounded-[var(--md-sys-shape-corner-large)] hover:border-[var(--md-sys-color-primary)] transition-all cursor-pointer group shadow-sm bg-opacity-50">
                 <div className="flex justify-between items-center mb-3">
                   <h4 className="font-bold text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-primary)] transition-colors">Calendário Editorial</h4>
                   <button className="md-button md-button-tonal !px-3 !py-1 !h-8 !rounded-full text-[10px] !font-black !gap-1 shadow-sm">
                      <Heart size={10} className="fill-current" /> 18
                   </button>
                 </div>
                 <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] leading-relaxed font-medium opacity-70">Visão mensal completa para orquestrar gravações, edições e lançamentos em massa.</p>
               </div>
            </div>
         </div>
       </div>
    </div>
  );
}

function PlanosTab() {
  const [faqsOpen, setFaqsOpen] = useState<number | null>(null);

  const plans = [
    { name: 'Gratuito', desc: 'Para quem está começando a criar conteúdo digital.', price: 'R$ 0', period: '/mês', current: false,
      features: ['Gerador de Ideias (10/mês)', 'Editor de Roteiros Básico', 'Analytics (7 dias)', 'Suporte da Comunidade'] },
    { name: 'Starter', desc: 'Traga consistência e frequência para sua rotina.', price: 'R$ 49', period: '/mês', current: false,
      features: ['Ideias Ilimitadas', 'Editor com I.A. Avançada', 'Analytics (30 dias)', 'Mini Calendário', 'To-do Simples'] },
    { name: 'Pro', desc: 'Acelere seu crescimento com dados profundos da I.A.', price: 'R$ 97', period: '/mês', current: true,
      features: ['Tudo do Starter', 'Roadmap Evolutivo Privado', 'Analytics Histórico Longevo', 'Sugestões de Algoritmo I.A.', 'Suporte Prioritário VIP'] },
    { name: 'Agency', desc: 'Para agências gerenciando múltiplos mega-criadores.', price: 'R$ 297', period: '/mês', current: false,
      features: ['Tudo do Pro', 'Múltiplos Perfis (Até 5)', 'Colaboração em Equipe', 'Relatórios White-label', 'Gerenciador de Mídia Privado', 'Acesso à API'] },
  ];

  const faqs = [
    { q: 'Posso cancelar minha assinatura a qualquer momento?', a: 'Com certeza! Você pode cancelar a qualquer hora diretamente pelo menu de Configurações no painel. O seu plano permanecerá ativo e você terá acesso total até o fim do ciclo de faturamento atual.' },
    { q: 'Há limites para a geração de conteúdo with Inteligência Artificial?', a: 'O plano Gratuito oferece um limite flexível mensal para você testar a ferramenta sem pressão. Os planos pagos possuem geração ilimitada baseada no uso razoável (fair use) da API da plataforma.' },
    { q: 'Vocês oferecem garantia ou reembolso?', a: 'Temos uma política de garantia de satisfação incondicional de 7 dias após a compra inicial de qualquer plano pago. Caso não goste da plataforma por qualquer motivo, devolvemos 100% do seu investimento de imediato, sem burocracia.' },
    { q: 'Como exatamente funciona a indicação de amigo ("Indicar e Ganhar")?', a: 'Acessando "Indique um amigo" no menu do Avatar, você gera seu link exclusivo. Ao enviar para um amigo e ele assinar um plano pago do CreatorOS, nosso sistema detecta a transação e adiciona +30 dias gratuitos na conta de ambos de forma automática.' }
  ];

  return (
    <div className="w-full space-y-24 animate-in fade-in duration-1000 pb-20 pt-8 px-4">
       {/* Pricing Header */}
       <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-[var(--md-sys-color-on-surface)] tracking-tight">Evolua sua produção</h2>
          <p className="text-lg md:text-xl text-[var(--md-sys-color-on-surface-variant)] opacity-80 leading-relaxed font-medium">
             Escolha o plano ideal para o seu momento e tenha acesso às ferramentas mais poderosas de I.A. para criadores.
          </p>
       </div>

       {/* Pricing Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((p, i) => (
             <div 
               key={i} 
               className={`relative bg-[var(--md-sys-color-surface-container)] rounded-[var(--md-sys-shape-corner-extra-large)] p-8 flex flex-col border transition-all duration-300 shadow-1 hover:shadow-2 ${p.current ? 'border-[var(--md-sys-color-primary)] scale-105 z-10' : 'border-[var(--md-sys-color-outline-variant)]'}`}
             >
                {p.current && (
                   <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-[10px] font-black px-6 py-1.5 rounded-full uppercase tracking-widest shadow-md">Seu Plano Atual</span>
                )}
                
                <div className="mb-8">
                   <h3 className="text-2xl font-black text-[var(--md-sys-color-on-surface)] mb-2">{p.name}</h3>
                   <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] leading-relaxed font-medium opacity-70 mb-6 h-10">{p.desc}</p>
                   <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-[var(--md-sys-color-on-surface)]">{p.price}</span>
                      <span className="text-sm font-bold text-[var(--md-sys-color-on-surface-variant)] opacity-60">{p.period}</span>
                   </div>
                </div>

                <ul className="space-y-4 mb-10 flex-1">
                   {p.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs text-[var(--md-sys-color-on-surface)] opacity-90 font-medium">
                         <div className="mt-0.5 p-0.5 rounded-full bg-[var(--md-sys-color-primary)]/10 text-[var(--md-sys-color-primary)]"><CheckCircle size={14} /></div>
                         {feature}
                      </li>
                   ))}
                </ul>

                <button className={`w-full md-button !rounded-full py-4 text-xs font-black uppercase tracking-widest transition-all ${p.current ? 'md-button-filled shadow-2' : 'md-button-outlined hover:bg-[var(--md-sys-color-primary)]/5'}`}>
                   {p.current ? 'Gerenciar Plano' : 'Começar Agora'}
                </button>
             </div>
          ))}
       </div>

       {/* FAQ Section */}
       <div className="bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)] rounded-[var(--md-sys-shape-corner-extra-large)] p-8 md:p-16 mt-16 shadow-1">
          <div className="max-w-4xl">
             <h3 className="text-3xl font-black text-[var(--md-sys-color-on-surface)] mb-4">Perguntas Frequentes</h3>
             <p className="text-[var(--md-sys-color-on-surface-variant)] mb-12 text-lg font-medium opacity-80">Tudo o que você precisa saber sobre as assinaturas do CreatorOS Engine.</p>
             
             <div className="space-y-4">
               {faqs.map((faq, i) => (
                  <div key={i} className="border border-[var(--md-sys-color-outline-variant)] rounded-[var(--md-sys-shape-corner-large)] bg-[var(--md-sys-color-surface)] overflow-hidden transition-all duration-300 shadow-sm">
                     <button 
                        onClick={() => setFaqsOpen(faqsOpen === i ? null : i)}
                        className="w-full flex justify-between items-center p-6 text-left hover:bg-[var(--md-sys-color-surface-variant)] transition-colors"
                     >
                        <span className="font-bold text-[var(--md-sys-color-on-surface)] pr-6 md:text-lg leading-tight">{faq.q}</span>
                        <ChevronDown size={24} className={`text-[var(--md-sys-color-primary)] transition-transform duration-300 ${faqsOpen === i ? 'rotate-180' : ''}`} />
                     </button>
                     {faqsOpen === i && (
                        <div className="p-6 pt-0 text-[var(--md-sys-color-on-surface-variant)] leading-relaxed font-medium animate-in slide-in-from-top-2">
                           {faq.a}
                        </div>
                     )}
                  </div>
               ))}
             </div>
          </div>
       </div>
    </div>
  );
}
