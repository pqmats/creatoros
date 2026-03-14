
"use client";


import React, { useState, useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { 
  Box, 
  Paper, 
  Typography, 
  Button, 
  IconButton, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField,
  Avatar,
  Chip,
  Tooltip,
  useTheme as useMuiTheme
} from "@mui/material";
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Youtube, 
  Instagram, 
  Twitter as TwitterIcon, 
  Music, 
  Video, 
  Image as ImageIcon, 
  Monitor, 
  Calendar as CalendarIcon,
  Clock,
  Trash2,
  Copy,
  Save,
  Upload,
  X as CloseIcon
} from "lucide-react";

// Types
interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  time: string;
  platform: 'youtube' | 'instagram' | 'tiktok' | 'x';
  type: 'video' | 'shorts' | 'reels' | 'post' | 'story';
  status: 'rascunho' | 'agendado' | 'publicado';
  description?: string;
  thumbnail?: string;
}

const SOCIAL_CONFIG = {
  youtube: { icon: Youtube, color: '#FF0000', label: 'YouTube' },
  instagram: { icon: Instagram, color: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', label: 'Instagram' },
  tiktok: { icon: Music, color: '#000000', label: 'TikTok' },
  x: { icon: CloseIcon, color: '#1DA1F2', label: 'X (Twitter)' }
};

const DEFAULT_EVENTS: CalendarEvent[] = [
  {
    id: '1',
    title: 'Estratégia de Marketing',
    start: new Date().toISOString().split('T')[0],
    time: '10:00',
    platform: 'instagram',
    type: 'reels',
    status: 'agendado',
    description: 'Vídeo sobre tendências de marketing 2026'
  },
  {
    id: '2',
    title: 'Vlog Semanal',
    start: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '18:00',
    platform: 'youtube',
    type: 'video',
    status: 'rascunho',
    description: 'Dia a dia de um criador de conteúdo'
  }
];

export default function CalendarioTab() {
  const [events, setEvents] = useState<CalendarEvent[]>(DEFAULT_EVENTS);
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [view, setView] = useState('dayGridMonth');
  const calendarRef = useRef<FullCalendar>(null);
  const muiTheme = useMuiTheme();

  const handleDateClick = (arg: any) => {
    setEditingEvent({
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      start: arg.dateStr,
      time: '12:00',
      platform: 'instagram',
      type: 'post',
      status: 'rascunho'
    });
    setIsModalOpen(true);
  };

  const handleEventClick = (arg: any) => {
    const event = events.find(e => e.id === arg.event.id);
    if (event) {
      setEditingEvent({ ...event });
      setIsModalOpen(true);
    }
  };

  const handleEventDrop = (arg: any) => {
    const updatedEvents = events.map(e => {
      if (e.id === arg.event.id) {
        return { ...e, start: arg.event.startStr };
      }
      return e;
    });
    setEvents(updatedEvents);
  };

  const handleSaveEvent = () => {
    if (editingEvent) {
      if (events.find(e => e.id === editingEvent.id)) {
        setEvents(events.map(e => e.id === editingEvent.id ? editingEvent : e));
      } else {
        setEvents([...events, editingEvent]);
      }
      setIsModalOpen(false);
      setEditingEvent(null);
    }
  };

  const handleDeleteEvent = () => {
    if (editingEvent) {
      setEvents(events.filter(e => e.id !== editingEvent.id));
      setIsModalOpen(false);
      setEditingEvent(null);
    }
  };

  const handleDuplicateEvent = () => {
    if (editingEvent) {
      const newEvent = {
        ...editingEvent,
        id: Math.random().toString(36).substr(2, 9),
        title: `${editingEvent.title} (Cópia)`
      };
      setEvents([...events, newEvent]);
      setIsModalOpen(false);
      setEditingEvent(null);
    }
  };

  const filteredEvents = events.filter(e => {
    return (filterPlatform === 'all' || e.platform === filterPlatform) &&
           (filterType === 'all' || e.type === filterType);
  });

  const renderEventContent = (eventInfo: any) => {
    const event = events.find(e => e.id === eventInfo.event.id);
    if (!event) return null;
    const config = SOCIAL_CONFIG[event.platform];
    const Icon = config.icon;

    return (
      <Box 
        sx={{ 
          p: 0.5, 
          borderRadius: 1, 
          background: event.platform === 'instagram' ? config.color : muiTheme.palette.mode === 'dark' ? '#2c2c2c' : '#f0f0f0',
          color: event.platform === 'instagram' || event.platform === 'tiktok' ? 'white' : 'inherit',
          borderLeft: event.platform !== 'instagram' ? `4px solid ${config.color}` : 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 0.2,
          overflow: 'hidden',
          boxShadow: 1,
          fontSize: '10px'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="caption" sx={{ fontWeight: 900, opacity: 0.8, fontSize: '9px' }}>{event.time}</Typography>
          <Icon size={12} />
        </Box>
        <Typography variant="caption" sx={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{event.title || 'Sem título'}</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.2 }}>
           <Typography variant="caption" sx={{ fontSize: '8px', opacity: 0.7, textTransform: 'uppercase' }}>{event.type}</Typography>
           <Box sx={{ width: 4, h: 4, borderRadius: 0.5, backgroundColor: event.status === 'publicado' ? '#4caf50' : event.status === 'agendado' ? '#2196f3' : '#9e9e9e' }} />
        </Box>
      </Box>
    );
  };

  return (
    <Box sx={{ p: { xs: 1, md: 2 }, height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Header / Custom Toolbar */}
      <Paper sx={{ p: 2, borderRadius: 1, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between', gap: 2, backgroundColor: 'var(--md-sys-color-surface-container-high)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button 
            variant="outlined" 
            onClick={() => { calendarRef.current?.getApi().today() }}
            sx={{ borderRadius: 1, fontWeight: 700 }}
          >
            Hoje
          </Button>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton onClick={() => calendarRef.current?.getApi().prev()}><ChevronLeft /></IconButton>
            <IconButton onClick={() => calendarRef.current?.getApi().next()}><ChevronRight /></IconButton>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 900, ml: 1, textTransform: 'capitalize' }}>
            {calendarRef.current?.getApi() && new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(calendarRef.current.getApi().getDate())}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
           <FormControl size="small" sx={{ minWidth: 120 }}>
             <InputLabel>Rede Social</InputLabel>
             <Select value={filterPlatform} label="Rede Social" onChange={(e) => setFilterPlatform(e.target.value)}>
               <MenuItem value="all">Todas</MenuItem>
               <MenuItem value="youtube">YouTube</MenuItem>
               <MenuItem value="instagram">Instagram</MenuItem>
               <MenuItem value="tiktok">TikTok</MenuItem>
               <MenuItem value="x">X (Twitter)</MenuItem>
             </Select>
           </FormControl>

           <FormControl size="small" sx={{ minWidth: 120 }}>
             <InputLabel>Tipo</InputLabel>
             <Select value={filterType} label="Tipo" onChange={(e) => setFilterType(e.target.value)}>
               <MenuItem value="all">Todos</MenuItem>
               <MenuItem value="video">Vídeo</MenuItem>
               <MenuItem value="shorts">Shorts</MenuItem>
               <MenuItem value="reels">Reels</MenuItem>
               <MenuItem value="post">Post</MenuItem>
               <MenuItem value="story">Story</MenuItem>
             </Select>
           </FormControl>

           <Box sx={{ display: 'flex', backgroundColor: 'var(--md-sys-color-surface-container-low)', borderRadius: 1, p: 0.5, border: '1px solid var(--md-sys-color-outline-variant)' }}>
             <Button 
               size="small" 
               variant={view === 'dayGridMonth' ? 'contained' : 'text'}
               onClick={() => { setView('dayGridMonth'); calendarRef.current?.getApi().changeView('dayGridMonth'); }}
               sx={{ borderRadius: 99, minWidth: 80 }}
             >
               Mês
             </Button>
             <Button 
               size="small"
               variant={view === 'timeGridWeek' ? 'contained' : 'text'}
               onClick={() => { setView('timeGridWeek'); calendarRef.current?.getApi().changeView('timeGridWeek'); }}
               sx={{ borderRadius: 1, minWidth: 80 }}
             >
               Semana
             </Button>
           </Box>

           <Button 
             variant="contained" 
             startIcon={<Plus size={18} />}
             onClick={() => { handleDateClick({ dateStr: new Date().toISOString().split('T')[0] }) }}
             sx={{ borderRadius: 1, px: 3, boxShadow: 'var(--md-sys-elevation-2)' }}
           >
             Novo Post
           </Button>
        </Box>
      </Paper>

      {/* Calendar Grid */}
      <Paper sx={{ 
        p: 2, 
        borderRadius: 1, 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        overflow: 'hidden', 
        backgroundColor: 'var(--md-sys-color-surface)', 
        border: '1px solid var(--md-sys-color-outline-variant)',
        minHeight: '500px' 
      }}>
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={false}
          locale="pt-br"
          events={filteredEvents}
          editable={true}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          weekends={true}
          eventContent={renderEventContent}
          dateClick={handleDateClick}
          eventClick={handleEventClick}
          eventDrop={handleEventDrop}
          height="100%"
          buttonText={{
            today: 'Hoje',
            month: 'Mês',
            week: 'Semana',
            day: 'Dia'
          }}
          dayHeaderContent={(args) => {
            const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
            return days[args.date.getDay()];
          }}
        />
      </Paper>

      {/* Event Modal */}
      <Dialog 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 1, p: 1 }
        }}
      >
        <DialogTitle sx={{ fontWeight: 900, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {editingEvent?.id ? 'Editar Post' : 'Novo Post'}
          <IconButton onClick={() => setIsModalOpen(false)}><CloseIcon size={20}/></IconButton>
        </DialogTitle>
        <DialogContent sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            fullWidth
            label="Título do Conteúdo"
            value={editingEvent?.title || ''}
            onChange={(e) => setEditingEvent(prev => prev ? {...prev, title: e.target.value} : null)}
          />
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Rede Social</InputLabel>
              <Select 
                value={editingEvent?.platform || 'instagram'} 
                label="Rede Social"
                onChange={(e) => setEditingEvent(prev => prev ? {...prev, platform: e.target.value as any} : null)}
              >
                <MenuItem value="youtube">YouTube</MenuItem>
                <MenuItem value="instagram">Instagram</MenuItem>
                <MenuItem value="tiktok">TikTok</MenuItem>
                <MenuItem value="x">X (Twitter)</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Tipo de Conteúdo</InputLabel>
              <Select 
                value={editingEvent?.type || 'post'} 
                label="Tipo de Conteúdo"
                onChange={(e) => setEditingEvent(prev => prev ? {...prev, type: e.target.value as any} : null)}
              >
                <MenuItem value="video">Vídeo</MenuItem>
                <MenuItem value="shorts">Shorts</MenuItem>
                <MenuItem value="reels">Reels</MenuItem>
                <MenuItem value="post">Post</MenuItem>
                <MenuItem value="story">Story</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              fullWidth
              label="Data"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={editingEvent?.start || ''}
              onChange={(e) => setEditingEvent(prev => prev ? {...prev, start: e.target.value} : null)}
            />
            <TextField
              fullWidth
              label="Horário"
              type="time"
              InputLabelProps={{ shrink: true }}
              value={editingEvent?.time || '12:00'}
              onChange={(e) => setEditingEvent(prev => prev ? {...prev, time: e.target.value} : null)}
            />
          </Box>

          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select 
              value={editingEvent?.status || 'rascunho'} 
              label="Status"
              onChange={(e) => setEditingEvent(prev => prev ? {...prev, status: e.target.value as any} : null)}
            >
              <MenuItem value="rascunho">Rascunho</MenuItem>
              <MenuItem value="agendado">Agendado</MenuItem>
              <MenuItem value="publicado">Publicado</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Descrição / Legenda"
            multiline
            rows={4}
            value={editingEvent?.description || ''}
            onChange={(e) => setEditingEvent(prev => prev ? {...prev, description: e.target.value} : null)}
          />

          <Box 
            sx={{ 
              p: 3, 
              border: '2px dashed var(--md-sys-color-outline-variant)', 
              borderRadius: 1, 
              textAlign: 'center',
              backgroundColor: 'var(--md-sys-color-surface-container-low)',
              cursor: 'pointer'
            }}
          >
            <Upload size={24} style={{ marginBottom: 8, opacity: 0.5 }} />
            <Typography variant="body2" sx={{ fontWeight: 700, opacity: 0.7 }}>Clique ou arraste a mídia para fazer o upload</Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 1 }}>
          <Button color="error" startIcon={<Trash2 size={18}/>} onClick={handleDeleteEvent} sx={{ mr: 'auto' }}>Excluir</Button>
          <Button variant="outlined" startIcon={<Copy size={18}/>} onClick={handleDuplicateEvent}>Duplicar</Button>
          <Button variant="contained" startIcon={<Save size={18}/>} onClick={handleSaveEvent} sx={{ borderRadius: 1, px: 4 }}>Salvar</Button>
        </DialogActions>
      </Dialog>

      <style jsx global>{`
        .fc {
          font-family: inherit;
          --fc-border-color: var(--md-sys-color-outline-variant);
          --fc-today-bg-color: color-mix(in srgb, var(--md-sys-color-primary), transparent 90%);
        }
        .fc .fc-col-header-cell {
          padding: 12px 0;
          text-transform: uppercase;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1px;
          color: var(--md-sys-color-on-surface-variant);
          background-color: var(--md-sys-color-surface-container-low);
        }
        .fc .fc-daygrid-day-number {
          padding: 8px;
          font-weight: 700;
          opacity: 0.7;
        }
        .fc-event {
          background-color: transparent !important;
          border: none !important;
        }
        .fc-theme-standard td, .fc-theme-standard th {
          border-color: var(--md-sys-color-outline-variant) !important;
        }
        .fc .fc-scrollgrid {
          border-radius: 8px;
          overflow: hidden;
        }
      `}</style>
    </Box>
  );
}
