import { useState } from 'react';
import { SpinnerCard } from './components/SpinnerCard';
import { IconCard, EmptyStateCard } from './components/IconCard';
import { CanvasCloud } from './components/CanvasCloud';
import {
  ScanningLine,
  RollingLetters,
  NeonGlow,
  TypingDots,
  TerminalTyping,
  GlitchText,
} from './components/TextSpinners';
import {
  DualRingOrbit,
  StrokeDashRing,
  PulseRings,
  SegmentSpinner,
  OrbitalDots,
  MultiRing,
  DashedOrbit,
  ConcentricPulse,
} from './components/RoundSpinners';
import {
  DotPulseGrid,
  WaveBars,
  RadarScan,
  InfiniteProgressBar,
  StaggerDots,
  GlitchLines,
  DNAHelix,
  CircuitTrace,
  BouncingArrows,
  PercentageCounter,
} from './components/LinesDotsSpinners';
import {
  CounterBox,
  WireframeCube,
  CheckerboardFlip,
  MorphingShape,
  FoldingSquare,
  PixelGrid,
  Starburst,
  GridScan,
  HourglassFlip,
  SwingingPendulum,
} from './components/SquareSpinners';
import {
  IconHome, IconSearch, IconMenu, IconArrowLeft, IconArrowRight,
  IconArrowUp, IconArrowDown, IconChevronLeft, IconChevronRight, IconChevronDown,
  IconPlus, IconClose, IconCheck, IconEdit, IconTrash, IconCopy,
  IconRefresh, IconDownload, IconUpload, IconExternal, IconMore, IconSettings,
  IconFile, IconFileText, IconFolder, IconFolderOpen, IconImage, IconCode, IconTerminal,
  IconMessage, IconMail, IconBell, IconUser, IconUsers, IconSend, IconMic,
  IconInfo, IconAlert, IconAlertCircle, IconCheckCircle, IconXCircle, IconClock,
  IconLock, IconUnlock, IconEye, IconEyeOff, IconZap, IconHeart, IconBookmark,
  IconStar, IconFlag, IconTag, IconFilter, IconSort,
  IconPlay, IconPause, IconStop, IconSkipBack, IconSkipForward,
  IconVolume, IconVolumeOff, IconCamera, IconMusic, IconMapPin, IconCalendar,
  IconGrid, IconList, IconLayers, IconDatabase, IconGlobe, IconWifi, IconBluetooth,
  IconSun, IconMoon,
  IconSparkles, IconBot, IconBrain, IconCpu, IconHash, IconLink, IconPaperclip,
  IconMaximize, IconMinimize, IconHelpCircle, IconLogOut, IconLogIn, IconShield,
  IconActivity, IconTrendingUp, IconBarChart, IconPieChart,
} from './components/icons';
import {
  EmptySearch, EmptyInbox, NoFiles, NoNotifications, NoInternet,
  EmptyTrash, NoData, ErrorState, SuccessState, NoUsers, EmptyFolder,
  ComingSoon, UnderConstruction, Unauthorized, Maintenance,
} from './components/EmptyStates';

// ─── Gallery Types ───
type GalleryTab = 'spinners' | 'icons';

// ─── Spinner Category ───
type SpinnerCategory = 'all' | 'text' | 'round' | 'lines' | 'square' | 'interactive';

const spinnerCategories: { key: SpinnerCategory; label: string }[] = [
  { key: 'all', label: 'ALL' },
  { key: 'text', label: 'TEXT' },
  { key: 'round', label: 'ROUND' },
  { key: 'lines', label: 'LINES' },
  { key: 'square', label: 'SQUARE' },
  { key: 'interactive', label: 'INTERACTIVE' },
];

const spinnerRegistry = [
  { component: <ScanningLine />, title: 'Scanning Line', subtitle: 'Text', category: 'text' as SpinnerCategory },
  { component: <RollingLetters />, title: 'Rolling Letters', subtitle: 'Text', category: 'text' as SpinnerCategory },
  { component: <NeonGlow />, title: 'Neon Glow', subtitle: 'Text', category: 'text' as SpinnerCategory },
  { component: <TypingDots />, title: 'Typing Dots', subtitle: 'Text', category: 'text' as SpinnerCategory },
  { component: <TerminalTyping />, title: 'Terminal Typing', subtitle: 'Text', category: 'text' as SpinnerCategory },
  { component: <GlitchText />, title: 'Glitch Text', subtitle: 'Text', category: 'text' as SpinnerCategory },
  { component: <DualRingOrbit />, title: 'Dual Ring Orbit', subtitle: 'Round', category: 'round' as SpinnerCategory },
  { component: <StrokeDashRing />, title: 'Stroke Dash Ring', subtitle: 'Round', category: 'round' as SpinnerCategory },
  { component: <PulseRings />, title: 'Pulse Rings', subtitle: 'Round', category: 'round' as SpinnerCategory },
  { component: <SegmentSpinner />, title: 'Segment Spinner', subtitle: 'Round', category: 'round' as SpinnerCategory },
  { component: <OrbitalDots />, title: 'Orbital Dots', subtitle: 'Round', category: 'round' as SpinnerCategory },
  { component: <MultiRing />, title: 'Multi Ring', subtitle: 'Round', category: 'round' as SpinnerCategory },
  { component: <DashedOrbit />, title: 'Dashed Orbit', subtitle: 'Round', category: 'round' as SpinnerCategory },
  { component: <ConcentricPulse />, title: 'Concentric Pulse', subtitle: 'Round', category: 'round' as SpinnerCategory },
  { component: <DotPulseGrid />, title: 'Dot Pulse Grid', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <WaveBars />, title: 'Wave Bars', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <RadarScan />, title: 'Radar Scan', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <InfiniteProgressBar />, title: 'Progress Bar', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <StaggerDots />, title: 'Stagger Dots', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <GlitchLines />, title: 'Glitch Lines', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <DNAHelix />, title: 'DNA Helix', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <CircuitTrace />, title: 'Circuit Trace', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <BouncingArrows />, title: 'Bouncing Arrows', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <PercentageCounter />, title: 'Percentage Counter', subtitle: 'Lines', category: 'lines' as SpinnerCategory },
  { component: <CounterBox />, title: 'Counter Box', subtitle: 'Square', category: 'square' as SpinnerCategory },
  { component: <WireframeCube />, title: 'Wireframe Cube', subtitle: 'Square', category: 'square' as SpinnerCategory },
  { component: <CheckerboardFlip />, title: 'Checkerboard', subtitle: 'Square', category: 'square' as SpinnerCategory },
  { component: <MorphingShape />, title: 'Morphing Shape', subtitle: 'Square', category: 'square' as SpinnerCategory },
  { component: <FoldingSquare />, title: 'Folding Square', subtitle: 'Square', category: 'square' as SpinnerCategory },
  { component: <PixelGrid />, title: 'Pixel Grid', subtitle: 'Square', category: 'square' as SpinnerCategory },
  { component: <Starburst />, title: 'Starburst', subtitle: 'Square', category: 'square' as SpinnerCategory },
  { component: <GridScan />, title: 'Grid Scan', subtitle: 'Square', category: 'square' as SpinnerCategory },
  { component: <HourglassFlip />, title: 'Hourglass', subtitle: 'Square', category: 'square' as SpinnerCategory },
  { component: <SwingingPendulum />, title: 'Pendulum', subtitle: 'Square', category: 'square' as SpinnerCategory },
];

// ─── Icon Registry ───
type IconCategory = 'all' | 'navigation' | 'actions' | 'files' | 'communication' | 'status' | 'media' | 'agent';

const iconCategories: { key: IconCategory; label: string }[] = [
  { key: 'all', label: 'ALL' },
  { key: 'navigation', label: 'NAV' },
  { key: 'actions', label: 'ACTIONS' },
  { key: 'files', label: 'FILES' },
  { key: 'communication', label: 'CHAT' },
  { key: 'status', label: 'STATUS' },
  { key: 'media', label: 'MEDIA' },
  { key: 'agent', label: 'AGENT' },
];

const iconRegistry: { component: React.ReactNode; name: string; category: IconCategory }[] = [
  // Navigation
  { component: <IconHome />, name: 'Home', category: 'navigation' },
  { component: <IconSearch />, name: 'Search', category: 'navigation' },
  { component: <IconMenu />, name: 'Menu', category: 'navigation' },
  { component: <IconArrowLeft />, name: 'Arrow Left', category: 'navigation' },
  { component: <IconArrowRight />, name: 'Arrow Right', category: 'navigation' },
  { component: <IconArrowUp />, name: 'Arrow Up', category: 'navigation' },
  { component: <IconArrowDown />, name: 'Arrow Down', category: 'navigation' },
  { component: <IconChevronLeft />, name: 'Chevron Left', category: 'navigation' },
  { component: <IconChevronRight />, name: 'Chevron Right', category: 'navigation' },
  { component: <IconChevronDown />, name: 'Chevron Down', category: 'navigation' },
  // Actions
  { component: <IconPlus />, name: 'Plus', category: 'actions' },
  { component: <IconClose />, name: 'Close', category: 'actions' },
  { component: <IconCheck />, name: 'Check', category: 'actions' },
  { component: <IconEdit />, name: 'Edit', category: 'actions' },
  { component: <IconTrash />, name: 'Trash', category: 'actions' },
  { component: <IconCopy />, name: 'Copy', category: 'actions' },
  { component: <IconRefresh />, name: 'Refresh', category: 'actions' },
  { component: <IconDownload />, name: 'Download', category: 'actions' },
  { component: <IconUpload />, name: 'Upload', category: 'actions' },
  { component: <IconExternal />, name: 'External', category: 'actions' },
  { component: <IconMore />, name: 'More', category: 'actions' },
  { component: <IconSettings />, name: 'Settings', category: 'actions' },
  { component: <IconFilter />, name: 'Filter', category: 'actions' },
  { component: <IconSort />, name: 'Sort', category: 'actions' },
  { component: <IconMaximize />, name: 'Maximize', category: 'actions' },
  { component: <IconMinimize />, name: 'Minimize', category: 'actions' },
  // Files
  { component: <IconFile />, name: 'File', category: 'files' },
  { component: <IconFileText />, name: 'File Text', category: 'files' },
  { component: <IconFolder />, name: 'Folder', category: 'files' },
  { component: <IconFolderOpen />, name: 'Folder Open', category: 'files' },
  { component: <IconImage />, name: 'Image', category: 'files' },
  { component: <IconCode />, name: 'Code', category: 'files' },
  { component: <IconTerminal />, name: 'Terminal', category: 'files' },
  { component: <IconLayers />, name: 'Layers', category: 'files' },
  { component: <IconDatabase />, name: 'Database', category: 'files' },
  { component: <IconPaperclip />, name: 'Paperclip', category: 'files' },
  // Communication
  { component: <IconMessage />, name: 'Message', category: 'communication' },
  { component: <IconMail />, name: 'Mail', category: 'communication' },
  { component: <IconBell />, name: 'Bell', category: 'communication' },
  { component: <IconUser />, name: 'User', category: 'communication' },
  { component: <IconUsers />, name: 'Users', category: 'communication' },
  { component: <IconSend />, name: 'Send', category: 'communication' },
  { component: <IconMic />, name: 'Mic', category: 'communication' },
  // Status
  { component: <IconInfo />, name: 'Info', category: 'status' },
  { component: <IconAlert />, name: 'Alert', category: 'status' },
  { component: <IconAlertCircle />, name: 'Alert Circle', category: 'status' },
  { component: <IconCheckCircle />, name: 'Check Circle', category: 'status' },
  { component: <IconXCircle />, name: 'X Circle', category: 'status' },
  { component: <IconClock />, name: 'Clock', category: 'status' },
  { component: <IconLock />, name: 'Lock', category: 'status' },
  { component: <IconUnlock />, name: 'Unlock', category: 'status' },
  { component: <IconEye />, name: 'Eye', category: 'status' },
  { component: <IconEyeOff />, name: 'Eye Off', category: 'status' },
  { component: <IconZap />, name: 'Zap', category: 'status' },
  { component: <IconHeart />, name: 'Heart', category: 'status' },
  { component: <IconBookmark />, name: 'Bookmark', category: 'status' },
  { component: <IconStar />, name: 'Star', category: 'status' },
  { component: <IconFlag />, name: 'Flag', category: 'status' },
  { component: <IconTag />, name: 'Tag', category: 'status' },
  { component: <IconHelpCircle />, name: 'Help', category: 'status' },
  { component: <IconShield />, name: 'Shield', category: 'status' },
  { component: <IconActivity />, name: 'Activity', category: 'status' },
  { component: <IconTrendingUp />, name: 'Trending', category: 'status' },
  { component: <IconBarChart />, name: 'Bar Chart', category: 'status' },
  { component: <IconPieChart />, name: 'Pie Chart', category: 'status' },
  // Media
  { component: <IconPlay />, name: 'Play', category: 'media' },
  { component: <IconPause />, name: 'Pause', category: 'media' },
  { component: <IconStop />, name: 'Stop', category: 'media' },
  { component: <IconSkipBack />, name: 'Skip Back', category: 'media' },
  { component: <IconSkipForward />, name: 'Skip Forward', category: 'media' },
  { component: <IconVolume />, name: 'Volume', category: 'media' },
  { component: <IconVolumeOff />, name: 'Volume Off', category: 'media' },
  { component: <IconCamera />, name: 'Camera', category: 'media' },
  { component: <IconMusic />, name: 'Music', category: 'media' },
  { component: <IconMapPin />, name: 'Map Pin', category: 'media' },
  { component: <IconCalendar />, name: 'Calendar', category: 'media' },
  { component: <IconGrid />, name: 'Grid', category: 'media' },
  { component: <IconList />, name: 'List', category: 'media' },
  { component: <IconGlobe />, name: 'Globe', category: 'media' },
  { component: <IconWifi />, name: 'Wifi', category: 'media' },
  { component: <IconBluetooth />, name: 'Bluetooth', category: 'media' },
  { component: <IconSun />, name: 'Sun', category: 'media' },
  { component: <IconMoon />, name: 'Moon', category: 'media' },
  // Agent
  { component: <IconSparkles />, name: 'Sparkles', category: 'agent' },
  { component: <IconBot />, name: 'Bot', category: 'agent' },
  { component: <IconBrain />, name: 'Brain', category: 'agent' },
  { component: <IconCpu />, name: 'CPU', category: 'agent' },
  { component: <IconHash />, name: 'Hash', category: 'agent' },
  { component: <IconLink />, name: 'Link', category: 'agent' },
  { component: <IconLogOut />, name: 'Log Out', category: 'agent' },
  { component: <IconLogIn />, name: 'Log In', category: 'agent' },
];

// ─── Empty State Registry ───
const emptyStateRegistry = [
  { component: <EmptySearch width={180} />, title: 'Empty Search', description: 'No results found for your query' },
  { component: <EmptyInbox width={180} />, title: 'Empty Inbox', description: 'No messages to display' },
  { component: <NoFiles width={180} />, title: 'No Files', description: 'Folder contains no files yet' },
  { component: <NoNotifications width={180} />, title: 'No Notifications', description: 'You are all caught up' },
  { component: <NoInternet width={180} />, title: 'No Connection', description: 'Check your internet connection' },
  { component: <EmptyTrash width={180} />, title: 'Empty Trash', description: 'Trash is currently empty' },
  { component: <NoData width={180} />, title: 'No Data', description: 'No data available to display' },
  { component: <ErrorState width={180} />, title: 'Error', description: 'Something went wrong' },
  { component: <SuccessState width={180} />, title: 'Success', description: 'Operation completed successfully' },
  { component: <NoUsers width={180} />, title: 'No Users', description: 'No users found in this group' },
  { component: <EmptyFolder width={180} />, title: 'Empty Folder', description: 'This folder is empty' },
  { component: <ComingSoon width={180} />, title: 'Coming Soon', description: 'This feature is in development' },
  { component: <UnderConstruction width={180} />, title: 'Under Construction', description: 'This page is being built' },
  { component: <Unauthorized width={180} />, title: 'Unauthorized', description: 'You do not have permission' },
  { component: <Maintenance width={180} />, title: 'Maintenance', description: 'System is undergoing maintenance' },
];

function App() {
  const [activeTab, setActiveTab] = useState<GalleryTab>('spinners');
  const [activeSpinnerCategory, setActiveSpinnerCategory] = useState<SpinnerCategory>('all');
  const [activeIconCategory, setActiveIconCategory] = useState<IconCategory>('all');

  const filteredSpinners = activeSpinnerCategory === 'all'
    ? spinnerRegistry
    : spinnerRegistry.filter((s) => s.category === activeSpinnerCategory);

  const filteredIcons = activeIconCategory === 'all'
    ? iconRegistry
    : iconRegistry.filter((i) => i.category === activeIconCategory);

  return (
    <div className="min-h-screen bg-[#161615] text-[#e3d9d4]">
      {/* Noise overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* ─── Header ─── */}
      <header className="sticky top-0 z-40 bg-[#161615]/90 backdrop-blur-sm border-b border-[#2a2a27]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-12">
          {/* Top row: title + gallery switcher */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <h1 className="font-space text-xl md:text-2xl font-medium tracking-[0.15em]">
                {activeTab === 'spinners' ? 'SPINNERS' : 'ICONS'}
              </h1>
              <span className="hidden md:block font-inter text-[10px] text-[#96918e] tracking-widest uppercase">
                {activeTab === 'spinners' ? 'Loading Animation Gallery' : 'UI Icon & Empty State Library'}
              </span>
            </div>

            {/* Gallery Switcher */}
            <div className="flex items-center border border-[#2a2a27]">
              <button
                onClick={() => setActiveTab('spinners')}
                className={`font-space text-[10px] md:text-xs tracking-[0.15em] px-3 md:px-4 py-2 transition-all duration-200 ${
                  activeTab === 'spinners'
                    ? 'text-[#99bd9c] bg-[#99bd9c]/5'
                    : 'text-[#96918e] hover:text-[#e3d9d4]'
                }`}
              >
                SPINNERS
              </button>
              <div className="w-[1px] h-5 bg-[#2a2a27]" />
              <button
                onClick={() => setActiveTab('icons')}
                className={`font-space text-[10px] md:text-xs tracking-[0.15em] px-3 md:px-4 py-2 transition-all duration-200 ${
                  activeTab === 'icons'
                    ? 'text-[#99bd9c] bg-[#99bd9c]/5'
                    : 'text-[#96918e] hover:text-[#e3d9d4]'
                }`}
              >
                ICONS
              </button>
            </div>
          </div>

          {/* Category nav */}
          <div className="flex items-center gap-1 pb-3 overflow-x-auto">
            {activeTab === 'spinners' ? (
              spinnerCategories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveSpinnerCategory(cat.key)}
                  className={`font-space text-[10px] tracking-[0.15em] px-2.5 py-1.5 whitespace-nowrap transition-all duration-200 ${
                    activeSpinnerCategory === cat.key
                      ? 'text-[#99bd9c] border border-[#99bd9c]/50 bg-[#99bd9c]/5'
                      : 'text-[#96918e] border border-transparent hover:text-[#e3d9d4] hover:border-[#353530]'
                  }`}
                >
                  {cat.label}
                </button>
              ))
            ) : (
              iconCategories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveIconCategory(cat.key)}
                  className={`font-space text-[10px] tracking-[0.15em] px-2.5 py-1.5 whitespace-nowrap transition-all duration-200 ${
                    activeIconCategory === cat.key
                      ? 'text-[#99bd9c] border border-[#99bd9c]/50 bg-[#99bd9c]/5'
                      : 'text-[#96918e] border border-transparent hover:text-[#e3d9d4] hover:border-[#353530]'
                  }`}
                >
                  {cat.label}
                </button>
              ))
            )}
          </div>
        </div>
      </header>

      {/* ─── Content ─── */}
      {activeTab === 'spinners' ? (
        <SpinnerGallery
          spinners={filteredSpinners}
          activeCategory={activeSpinnerCategory}
        />
      ) : (
        <IconGallery
          icons={filteredIcons}
          activeCategory={activeIconCategory}
        />
      )}

      {/* Footer */}
      <footer className="max-w-[1440px] mx-auto px-4 md:px-12 py-8 border-t border-[#2a2a27]">
        <div className="flex items-center justify-between">
          <span className="font-inter text-[10px] text-[#4a463f] tracking-wider">
            Built for Agent UI Systems
          </span>
          <span className="font-space text-[10px] text-[#4a463f] tracking-wider">
            React + Tailwind + Three.js
          </span>
        </div>
      </footer>
    </div>
  );
}

// ─── Spinner Gallery ───
function SpinnerGallery({
  spinners,
  activeCategory,
}: {
  spinners: typeof spinnerRegistry;
  activeCategory: SpinnerCategory;
}) {
  return (
    <>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div>
            <span className="font-space text-[10px] tracking-[0.4em] text-[#99bd9c] uppercase block mb-3">
              Agent UI Components
            </span>
            <h2 className="font-space text-4xl md:text-6xl font-light tracking-tight text-[#e3d9d4] leading-[0.95]">
              Loading
              <br />
              <span className="text-[#4a463f]">Animations</span>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="font-space text-3xl md:text-5xl font-medium text-[#e3d9d4] tabular-nums">
                {spinnerRegistry.length}
              </span>
              <span className="font-inter text-xs text-[#96918e] block mt-1">Variants</span>
            </div>
            <div className="w-[1px] h-12 bg-[#2a2a27]" />
            <div>
              <span className="font-space text-3xl md:text-5xl font-medium text-[#99bd9c] tabular-nums">5</span>
              <span className="font-inter text-xs text-[#96918e] block mt-1">Categories</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        <div className="h-[1px] bg-[#2a2a27]" />
      </div>

      {/* Grid */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-8 md:py-12">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-space text-xs tracking-[0.3em] text-[#96918e] uppercase">
            {activeCategory === 'all' ? 'ALL SPINNERS' : `${activeCategory} SPINNERS`}
          </span>
          <div className="flex-1 h-[1px] bg-[#2a2a27]" />
          <span className="font-space text-[10px] text-[#4a463f]">{spinnerRegistry.length} items</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[1px] bg-[#2a2a27]">
          {spinners.map((s, i) => (
            <div key={`${s.title}-${i}`} className="bg-[#161615]">
              <SpinnerCard title={s.title} subtitle={s.subtitle} index={i}>
                {s.component}
              </SpinnerCard>
            </div>
          ))}
        </div>
      </section>

      {/* Canvas */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-8 md:py-12">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-space text-xs tracking-[0.3em] text-[#99bd9c] uppercase">Interactive Effect</span>
          <div className="flex-1 h-[1px] bg-[#2a2a27]" />
          <span className="font-space text-[10px] text-[#4a463f]">Three.js / WebGL</span>
        </div>
        <div className="border border-[#2a2a27] relative group hover:border-[#353530] transition-colors duration-300">
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#99bd9c]/0 group-hover:border-[#99bd9c] transition-colors duration-300 z-10" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#99bd9c]/0 group-hover:border-[#99bd9c] transition-colors duration-300 z-10" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#99bd9c]/0 group-hover:border-[#99bd9c] transition-colors duration-300 z-10" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#99bd9c]/0 group-hover:border-[#99bd9c] transition-colors duration-300 z-10" />
          <CanvasCloud />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between pointer-events-none">
            <div>
              <span className="block font-space text-[10px] tracking-[0.2em] text-[#99bd9c] uppercase">Particle Cloud</span>
              <span className="block font-inter text-[10px] text-[#96918e]/60 mt-0.5">Mouse-reactive shader with Simplex noise</span>
            </div>
            <span className="font-space text-[10px] text-[#4a463f]">00</span>
          </div>
        </div>
      </section>
    </>
  );
}

// ─── Icon Gallery ───
function IconGallery({
  icons,
  activeCategory,
}: {
  icons: typeof iconRegistry;
  activeCategory: IconCategory;
}) {
  return (
    <>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div>
            <span className="font-space text-[10px] tracking-[0.4em] text-[#99bd9c] uppercase block mb-3">
              UI Components
            </span>
            <h2 className="font-space text-4xl md:text-6xl font-light tracking-tight text-[#e3d9d4] leading-[0.95]">
              Icon
              <br />
              <span className="text-[#4a463f]">Library</span>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="font-space text-3xl md:text-5xl font-medium text-[#e3d9d4] tabular-nums">
                {iconRegistry.length}
              </span>
              <span className="font-inter text-xs text-[#96918e] block mt-1">Icons</span>
            </div>
            <div className="w-[1px] h-12 bg-[#2a2a27]" />
            <div className="text-right">
              <span className="font-space text-3xl md:text-5xl font-medium text-[#99bd9c] tabular-nums">
                {emptyStateRegistry.length}
              </span>
              <span className="font-inter text-xs text-[#96918e] block mt-1">Empty States</span>
            </div>
            <div className="w-[1px] h-12 bg-[#2a2a27]" />
            <div>
              <span className="font-space text-3xl md:text-5xl font-medium text-[#e3d9d4] tabular-nums">8</span>
              <span className="font-inter text-xs text-[#96918e] block mt-1">Categories</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        <div className="h-[1px] bg-[#2a2a27]" />
      </div>

      {/* Icons Grid */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-8 md:py-12">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-space text-xs tracking-[0.3em] text-[#96918e] uppercase">
            {activeCategory === 'all' ? 'ALL ICONS' : `${activeCategory} ICONS`}
          </span>
          <div className="flex-1 h-[1px] bg-[#2a2a27]" />
          <span className="font-space text-[10px] text-[#4a463f]">{iconRegistry.length} icons</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-[1px] bg-[#2a2a27]">
          {icons.map((icon, i) => (
            <div key={`${icon.name}-${i}`} className="bg-[#161615]">
              <IconCard name={icon.name} category={icon.category} index={i}>
                {icon.component}
              </IconCard>
            </div>
          ))}
        </div>
      </section>

      {/* Empty States */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-12 py-8 md:py-12">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-space text-xs tracking-[0.3em] text-[#99bd9c] uppercase">Empty State Illustrations</span>
          <div className="flex-1 h-[1px] bg-[#2a2a27]" />
          <span className="font-space text-[10px] text-[#4a463f]">{emptyStateRegistry.length} illustrations</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[1px] bg-[#2a2a27]">
          {emptyStateRegistry.map((state, i) => (
            <div key={`${state.title}-${i}`} className="bg-[#161615]">
              <EmptyStateCard title={state.title} description={state.description} index={i}>
                {state.component}
              </EmptyStateCard>
            </div>
          ))}
        </div>
      </section>

      {/* Usage Note */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-12 pb-12">
        <div className="border border-[#2a2a27] p-6">
          <span className="font-space text-[10px] tracking-[0.3em] text-[#99bd9c] uppercase block mb-3">Usage</span>
          <p className="font-inter text-xs text-[#96918e] leading-relaxed mb-3">
            Click any icon to copy its JSX component name to clipboard. Import icons from the library:
          </p>
          <code className="font-mono text-[10px] text-[#e3d9d4] bg-[#1b1b19] px-3 py-2 block border border-[#2a2a27]">
            {'import { IconSearch, IconFile, IconBot } from \'./components/icons\';'}
          </code>
          <p className="font-inter text-xs text-[#96918e] leading-relaxed mt-3">
            All icons are 24&times;24 SVGs with consistent 1.5px stroke and square linecaps. Empty states are 200&times;160 SVG illustrations.
          </p>
        </div>
      </section>
    </>
  );
}

export default App;
