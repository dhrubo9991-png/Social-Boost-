/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Menu,
  X,
  ShoppingCart,
  ListOrdered,
  Layers,
  CreditCard,
  Headphones,
  Search,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Loader2,
  ExternalLink,
  Copy,
  Check,
  Send,
  MessageCircle,
  Info,
  DollarSign,
  RefreshCw,
  Wallet,
  TrendingUp,
  ShieldCheck,
  Award,
  Star,
  ChevronLeft,
  ChevronRight,
  Download,
  Link2,
  ArrowDownToLine,
  ArrowUpFromLine,
  Clock,
  Hash,
  XCircle,
  Sun,
  Moon,
  Sparkles,
  UserCircle
} from 'lucide-react';
import logoImg from './assets/logo.jpg';

const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw7TiJBa2CPohPeIUg2rmFVQPmweyivaVmDdHxocV8ThIBsA1FimlCi9h8JZipk6LcaAg/exec';

interface ServiceItem {
  id: number | string;
  platform: string;
  category: string;
  name: string;
  rate: number;
  min: number;
  max: number;
  details?: string;
}

const FALLBACK_SERVICES: ServiceItem[] = [
  {
    id: 1,
    platform: 'Facebook',
    category: 'Premium Quality',
    name: 'Facebook Followers',
    rate: 45,
    min: 100,
    max: 50000,
    details: 'Start Time: 0-10 Minutes | Speed: 50K-100K+/Day | Quality: Premium Quality',
  },
  {
    id: 2,
    platform: 'Facebook',
    category: 'Premium Quality',
    name: 'Facebook Reactions',
    rate: 40,
    min: 100,
    max: 50000,
    details: 'Start Time: 0-10 Minutes | Speed: 50K-100K+/Day | Quality: Premium Quality',
  },
  {
    id: 3,
    platform: 'Facebook',
    category: 'Premium Quality',
    name: 'Facebook Video Views',
    rate: 35,
    min: 100,
    max: 50000,
    details: 'Start Time: 0-10 Minutes | Speed: 50K-100K+/Day | Quality: Premium Quality',
  },
  {
    id: 4,
    platform: 'Facebook',
    category: 'Premium Quality',
    name: 'Facebook Monetizable Views',
    rate: 45,
    min: 100,
    max: 50000,
    details: 'Start Time: 0-10 Minutes | Speed: 50K-100K+/Day | Quality: Premium Quality',
  },
  {
    id: 5,
    platform: 'Facebook',
    category: 'Bangladeshi',
    name: 'Bangladeshi Facebook Followers',
    rate: 240,
    min: 100,
    max: 50000,
    details: 'Speed: 1K-5K/Day | Refill: Lifetime | Quality: Real Quality',
  },
  {
    id: 6,
    platform: 'Facebook',
    category: 'Bangladeshi',
    name: 'Bangladeshi Facebook Reactions',
    rate: 220,
    min: 100,
    max: 50000,
    details: 'Speed: 1K-5K/Day | Refill: Lifetime | Quality: Real Quality',
  },
  {
    id: 7,
    platform: 'Facebook',
    category: 'Bangladeshi',
    name: 'Bangladeshi Facebook Group Members',
    rate: 240,
    min: 100,
    max: 50000,
    details: 'Speed: 1K-5K/Day | Refill: Lifetime | Quality: Real Quality',
  },
  {
    id: 8,
    platform: 'Instagram',
    category: 'Premium Quality',
    name: 'Instagram Followers',
    rate: 180,
    min: 100,
    max: 50000,
    details: 'Start Time: 0-10 Minutes | Speed: 50K-100K+/Day | Quality: Premium Quality',
  },
  {
    id: 9,
    platform: 'Instagram',
    category: 'Instant Start',
    name: 'Instagram Likes',
    rate: 25,
    min: 100,
    max: 50000,
    details: 'Start Time: Instant | Speed: 10K/Day | Quality: High Quality',
  },
  {
    id: 10,
    platform: 'Instagram',
    category: 'High Quality',
    name: 'Instagram Views',
    rate: 15,
    min: 100,
    max: 50000,
    details: 'Start Time: Instant | Speed: 50K/Day | Quality: High Quality',
  },
];

const EXAMPLE_LINKS: Record<string, string> = {
  Facebook: 'https://facebook.com/your-page-or-post',
  Instagram: 'https://instagram.com/your-username',
  YouTube: 'https://youtube.com/watch?v=example',
  TikTok: 'https://tiktok.com/@your-username',
  Telegram: 'https://t.me/your-channel',
  X: 'https://x.com/your-username',
  Spotify: 'https://open.spotify.com/track/example',
  LinkedIn: 'https://linkedin.com/in/your-profile',
  Discord: 'https://discord.gg/your-invite',
  SoundCloud: 'https://soundcloud.com/your-track',
  'Website / Traffic': 'https://your-website.com',
};

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('smm_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('smm_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const [currentTab, setCurrentTab] = useState<
    'new-order' | 'orders' | 'services' | 'payment' | 'support' | 'about'
  >('new-order');
  const [rightDetailTab, setRightDetailTab] = useState<'details' | 'payment-guide'>('details');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isDrawerAnimating, setIsDrawerAnimating] = useState(false);
  const [supportWidgetOpen, setSupportWidgetOpen] = useState(false);
  const [supportWidgetDismissed, setSupportWidgetDismissed] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState<'bkash' | 'nagad' | null>(null);

  const appsScriptUrl = DEFAULT_APPS_SCRIPT_URL;

  const showHtmlExport =
    import.meta.env.VITE_EXPORT_HTML !== 'true' &&
    typeof window !== 'undefined' &&
    (window.location.hostname.includes('ais-') ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1');

  const [isDownloadingHtml, setIsDownloadingHtml] = useState(false);
  const handleDownloadHtml = async () => {
    setIsDownloadingHtml(true);
    try {
      const res = await fetch('/social-boost.html');
      if (!res.ok) throw new Error('Failed to load HTML bundle');
      const html = await res.text();
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'index.html';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      window.location.href = '/social-boost.html';
    } finally {
      setIsDownloadingHtml(false);
    }
  };

  const [services, setServices] = useState<ServiceItem[]>(FALLBACK_SERVICES);
  const [siteStats, setSiteStats] = useState({
    ordersCompleted: '44,898',
    activeServices: '100+',
    activeUsers: '10,595',
    satisfaction: '99.9%',
  });
  const [isLoadingServices, setIsLoadingServices] = useState(false);

  // Order Form state
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [quickServiceSearch, setQuickServiceSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [targetLink, setTargetLink] = useState('');
  const [quantity, setQuantity] = useState<number>(1000);
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad'>('bkash');
  const [senderNumber, setSenderNumber] = useState('');
  const [trxId, setTrxId] = useState('');

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastOrderResult, setLastOrderResult] = useState<any | null>(null);
  const [orderError, setOrderError] = useState('');

  // Orders Tracker state
  const [searchQuery, setSearchQuery] = useState('');
  const [trackedOrders, setTrackedOrders] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('smm_my_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [remoteOrderStatus, setRemoteOrderStatus] = useState<any>(null);
  const [isSearchingRemote, setIsSearchingRemote] = useState(false);

  // Services Filter state
  const [serviceSearchTerm, setServiceSearchTerm] = useState('');
  const [servicePlatformFilter, setServicePlatformFilter] = useState('All');

  // Reviews Carousel state
  const reviewsTrackRef = useRef<HTMLDivElement | null>(null);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  const customerReviews = [
    {
      name: 'জয় রায়',
      initials: 'জয়',
      location: 'ময়মনসিংহ',
      service: 'Facebook Followers',
      timeAgo: '২ দিন আগে',
      rating: 5,
      avatarGradient: 'from-purple-600 to-pink-600',
      text: 'আমার ক্লথিং পেজের জন্য ৩,০০০ ফলোয়ার অর্ডার করেছিলাম। পেমেন্ট করার প্রায় ১২-১৫ মিনিটের মধ্যেই কাজ শুরু হয়ে যায়, আর এখনো পর্যন্ত ড্রপ দেখিনি।'
    },
    {
      name: 'রাকিবুল ইসলাম',
      initials: 'রা',
      location: 'নাসিরাবাদ, চট্টগ্রাম',
      service: 'YouTube Views',
      timeAgo: '৫ দিন আগে',
      rating: 5,
      avatarGradient: 'from-blue-600 to-purple-600',
      text: 'নতুন চ্যানেলের দুইটা ভিডিওতে ভিউজ নিয়েছিলাম। শুরু হতে একটু সময় নিলেও একবার স্টার্ট হওয়ার পর একদম স্মুথলি ডেলিভারি দিয়েছে।'
    },
    {
      name: 'নুসরাত জাহান',
      initials: 'নু',
      location: 'জিন্দাবাজার, সিলেট',
      service: 'Instagram Reels Views',
      timeAgo: '১ সপ্তাহ আগে',
      rating: 5,
      avatarGradient: 'from-pink-600 to-orange-600',
      text: 'প্রথমবার TrxID দিতে গিয়ে একটু ভুল করেছিলাম, পরে হোয়াটসঅ্যাপে মেসেজ দেওয়ার সাথে সাথেই সাপোর্ট থেকে ঠিক করে অর্ডার রান করে দিয়েছে।'
    },
    {
      name: 'শরিফুল ইসলাম',
      initials: 'শ',
      location: 'সাহেব বাজার, রাজশাহী',
      service: 'Bangladeshi Reactions',
      timeAgo: 'গত সপ্তাহে',
      rating: 4,
      avatarGradient: 'from-emerald-600 to-teal-600',
      text: 'বাংলাদেশি রিয়েল রিয়্যাকশনগুলো আসলেই কাজের, আইডিগুলো দেখতে ন্যাচারাল। বিকেলের দিকে একটু ধীরে আসছিল, তবে রাতের আগেই পুরোটা কমপ্লিট হয়েছে।'
    },
    {
      name: 'মেহেদী হাসান',
      initials: 'মে',
      location: 'শিববাড়ী, খুলনা',
      service: 'TikTok Followers',
      timeAgo: '২ সপ্তাহ আগে',
      rating: 5,
      avatarGradient: 'from-cyan-600 to-blue-600',
      text: 'টিকটক অ্যাকাউন্টে লাইভ অপশন অন করার জন্য ১,০০০ ফলোয়ার অর্ডার দিয়েছিলাম। কোনো ঝামেলা ছাড়াই ডেলিভারি পেয়েছি, রেটও বেশ কম।'
    },
    {
      name: 'সাব্বির হোসেন',
      initials: 'সা',
      location: 'কান্দিরপাড়, কুমিল্লা',
      service: 'Telegram Members',
      timeAgo: '৩ সপ্তাহ আগে',
      rating: 5,
      avatarGradient: 'from-sky-600 to-indigo-600',
      text: 'আমাদের নিউজ চ্যানেলের জন্য ২,০০০ টেলিগ্রাম মেম্বার নিয়েছি। বিকাশে সেন্ড মানি করে রেফারেন্স কোড দিয়ে ট্র্যাক করাটা আমার কাছে খুব ভালো লেগেছে।'
    },
    {
      name: 'ফারহানা আক্তার',
      initials: 'ফা',
      location: 'উত্তরা, ঢাকা',
      service: 'Facebook Video Views',
      timeAgo: '১ মাস আগে',
      rating: 5,
      avatarGradient: 'from-fuchsia-600 to-purple-600',
      text: 'প্রায় দেড় মাস ধরে ক্লায়েন্টের পেজের জন্য এখান থেকে রেগুলার অর্ডার করি। মনিটাইজেবল ভিউস আর ফলোয়ার্সের কোয়ালিটি খুবই ভালো।'
    }
  ];

  const scrollToReview = (index: number) => {
    const container = reviewsTrackRef.current;
    if (!container) return;
    const clampedIndex = Math.max(0, Math.min(index, customerReviews.length - 1));
    const card = container.children[clampedIndex] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({
        left: card.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
      setActiveReviewIndex(clampedIndex);
    }
  };

  const handleReviewsScroll = () => {
    const container = reviewsTrackRef.current;
    if (!container) return;
    const scrollLeft = container.scrollLeft;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(container.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const diff = Math.abs(el.offsetLeft - container.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveReviewIndex(closestIdx);
  };

  const toggleDrawer = (open: boolean) => {
    if (open) {
      setDrawerOpen(true);
      requestAnimationFrame(() => setIsDrawerAnimating(true));
    } else {
      setIsDrawerAnimating(false);
      setTimeout(() => setDrawerOpen(false), 250);
    }
  };

  const copyPhoneNumber = async (which: 'bkash' | 'nagad') => {
    try {
      await navigator.clipboard.writeText('01752437830');
      setCopiedNumber(which);
      setTimeout(() => setCopiedNumber(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  useEffect(() => {
    fetchServicesFromBackend(appsScriptUrl);
    const interval = setInterval(() => {
      fetchServicesFromBackend(appsScriptUrl, true);
    }, 25000);
    return () => clearInterval(interval);
  }, [appsScriptUrl]);

  const fetchServicesFromBackend = async (url: string, silent = false) => {
    if (!silent) setIsLoadingServices(true);
    try {
      const res = await fetch(`${url}?action=services`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      if (data.ok && Array.isArray(data.services) && data.services.length > 0) {
        const mapped = data.services.map((s: any, idx: number) => ({
          id: idx + 1,
          platform: s.platform || 'General',
          category: s.tag || s.platform || 'Standard',
          name: s.n,
          rate: Number(s.rate),
          min: Number(s.min) || 100,
          max: Number(s.max) || 50000,
          details: s.d || '',
        }));
        setServices(mapped);
        if (data.stats && typeof data.stats === 'object') {
          setSiteStats((prev) => ({
            ordersCompleted: data.stats.ordersCompleted != null ? String(data.stats.ordersCompleted) : prev.ordersCompleted,
            activeServices: data.stats.activeServices != null ? String(data.stats.activeServices) : prev.activeServices,
            activeUsers: data.stats.activeUsers != null ? String(data.stats.activeUsers) : prev.activeUsers,
            satisfaction: data.stats.satisfaction != null ? String(data.stats.satisfaction) : prev.satisfaction,
          }));
        }
      }
    } catch (err: any) {
      console.warn('Using fallback services due to network/CORS:', err.message);
    } finally {
      if (!silent) setIsLoadingServices(false);
    }
  };

  const matchesPlatform = (servicePlatform: string, selected: string) => {
    if (selected === 'All' || selected === 'Everything') return true;
    const sp = servicePlatform.toLowerCase();
    const sel = selected.toLowerCase();
    if (sel === 'x' || sel === 'twitter') return sp.includes('twitter') || sp === 'x' || sp.includes('x (');
    if (sel === 'linkedin') return sp.includes('linkedin') || sp.includes('threads');
    if (sel.includes('website')) return sp.includes('website') || sp.includes('traffic');
    return sp === sel || sp.includes(sel);
  };

  const platforms = [
    {
      name: 'Everything',
      value: 'All',
      badgeBg: 'bg-purple-600/90',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M3 10.5L12 3l9 7.5M5 9.5V20h5v-6h4v6h5V9.5" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      value: 'Facebook',
      badgeBg: 'bg-[#1877F2]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      value: 'YouTube',
      badgeBg: 'bg-[#FF0000]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42A2.51 2.51 0 0 0 2.42 7.19C2 8.75 2 12 2 12s0 3.25.42 4.81a2.51 2.51 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      value: 'Instagram',
      badgeBg: 'bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#962fbf]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07-3.2 0-3.58-.01-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85c.15-3.23 1.66-4.77 4.92-4.92 1.27-.06 1.65-.07 4.85-.07zm0 3.68a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
        </svg>
      ),
    },
    {
      name: 'Twitter',
      value: 'X',
      badgeBg: 'bg-[#0b0f17]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82L4.99 21.75H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23z" />
        </svg>
      ),
    },
    {
      name: 'Spotify',
      value: 'Spotify',
      badgeBg: 'bg-[#1DB954]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.6-.12-.42.18-.78.6-.9 4.56-1.02 8.52-.6 11.76 1.44.36.18.48.66.24 1.02zm1.44-3.84c-.3.48-.9.66-1.38.36-3.24-1.98-8.16-2.58-11.94-1.41-.54.18-1.14-.12-1.32-.66-.18-.54.12-1.14.66-1.32 4.38-1.32 9.78-.66 13.62 1.68.48.3.66.9.36 1.35zm.12-4.08C14.88 7.26 8.64 7.02 5.04 8.16c-.66.2-1.38-.18-1.58-.84-.2-.66.18-1.38.84-1.58 4.2-1.32 11.22-1.02 15.42 1.5.6.36.78 1.14.42 1.74-.36.6-1.14.78-1.74.42z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      value: 'TikTok',
      badgeBg: 'bg-[#0b0f17]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .6.05.88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4c-.34 0-.68-.04-1.04-.1z" />
        </svg>
      ),
    },
    {
      name: 'Linkedin',
      value: 'LinkedIn',
      badgeBg: 'bg-[#0A66C2]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      ),
    },
    {
      name: 'Telegram',
      value: 'Telegram',
      badgeBg: 'bg-[#2AABEE]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16.64 8.37l-1.56 7.36c-.12.52-.43.65-.87.4l-2.4-1.77-1.16 1.12c-.13.13-.24.24-.49.24l.17-2.45 4.46-4.03c.19-.17-.04-.27-.3-.1l-5.51 3.47-2.38-.74c-.52-.16-.53-.52.11-.77l9.29-3.58c.43-.16.81.1.64.85z" />
        </svg>
      ),
    },
    {
      name: 'Discord',
      value: 'Discord',
      badgeBg: 'bg-[#5865F2]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52l-.61 1.25a18.27 18.27 0 0 0-5.49 0l-.62-1.25a19.74 19.74 0 0 0-4.88 1.52C.53 9.05-.32 13.58.1 18.06a19.9 19.9 0 0 0 5.99 3.03l1.23-1.99-1.87-.89.37-.29c3.93 1.79 8.18 1.79 12.06 0l.37.29-1.87.89 1.23 1.99a19.84 19.84 0 0 0 6-3.03c.5-5.18-.84-9.67-3.55-13.66z" />
        </svg>
      ),
    },
    {
      name: 'Website Traffic',
      value: 'Website / Traffic',
      badgeBg: 'bg-[#0284c7]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.66 0 3-4.03 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4.03-3-9s1.34-9 3-9" />
        </svg>
      ),
    },
    {
      name: 'Soundcloud',
      value: 'SoundCloud',
      badgeBg: 'bg-[#FF5500]',
      icon: (
        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.56 8.87V17h8.76c1.5 0 2.68-1.19 2.68-2.66 0-1.39-1.07-2.54-2.44-2.65-.41-2.34-2.47-4.12-4.96-4.12-1.58 0-2.99.72-3.92 1.85-.08-.19-.12-.36-.12-.55zM9.6 9.8V17h1.1V9.5c-.39.07-.75.17-1.1.3zm-1.9 1.4V17h1.1v-6.1c-.38.07-.75.18-1.1.3zm-1.9 1.3V17h1.1v-4.6c-.39.03-.76.09-1.1.1zM2 14.3V17h1.1v-2.8c-.4.03-.77.08-1.1.1z" />
        </svg>
      ),
    },
  ];

  const platformFilteredServices = useMemo(() => {
    const q = quickServiceSearch.trim().toLowerCase();
    return services.filter((s) => {
      const matchPlat = matchesPlatform(s.platform, selectedPlatform);
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.platform.toLowerCase().includes(q) ||
        String(s.id).includes(q);
      return matchPlat && matchQ;
    });
  }, [services, selectedPlatform, quickServiceSearch]);

  const availableCategories = useMemo(() => {
    return Array.from(new Set(platformFilteredServices.map((s) => s.category)));
  }, [platformFilteredServices]);

  useEffect(() => {
    if (availableCategories.length > 0) {
      if (!availableCategories.includes(selectedCategory)) {
        setSelectedCategory(availableCategories[0]);
      }
    } else {
      setSelectedCategory('');
    }
  }, [availableCategories, selectedCategory]);

  const availableServices = useMemo(() => {
    return platformFilteredServices.filter((s) => !selectedCategory || s.category === selectedCategory);
  }, [platformFilteredServices, selectedCategory]);

  useEffect(() => {
    if (availableServices.length > 0) {
      const stillValid = availableServices.some((s) => s.id.toString() === selectedServiceId);
      if (!stillValid) {
        setSelectedServiceId(availableServices[0].id.toString());
        setQuantity(availableServices[0].min);
      }
    } else {
      setSelectedServiceId('');
    }
  }, [availableServices, selectedServiceId]);

  const selectedServiceObj = useMemo(() => {
    if (availableServices.length === 0) return null;
    return (
      availableServices.find((s) => s.id.toString() === selectedServiceId) ||
      availableServices[0]
    );
  }, [availableServices, selectedServiceId]);

  const calculatedCharge = useMemo(() => {
    if (!selectedServiceObj) return 0;
    return Number(((quantity / 1000) * selectedServiceObj.rate).toFixed(2));
  }, [quantity, selectedServiceObj]);

  const activePlatformBadge = useMemo(() => {
    const platName =
      selectedServiceObj?.platform ||
      (selectedPlatform !== 'All' ? selectedPlatform : 'Facebook');
    return (
      platforms.find((p) => matchesPlatform(platName, p.value) && p.value !== 'All') ||
      platforms[1]
    );
  }, [selectedServiceObj, selectedPlatform]);

  const parsedStartTime = useMemo(() => {
    const details = selectedServiceObj?.details || '';
    const match = details.match(/Start Time:\s*([^|]+)/i) || details.match(/Speed:\s*([^|]+)/i);
    return match ? match[1].trim() : '0-15 Minutes';
  }, [selectedServiceObj]);

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderError('');

    if (!targetLink.trim()) {
      setOrderError('Please enter a valid target link.');
      return;
    }
    if (!senderNumber.trim() || !/^01\d{9}$/.test(senderNumber)) {
      setOrderError('Please enter a valid 11-digit sender phone number (e.g. 01752437830).');
      return;
    }
    if (!trxId.trim()) {
      setOrderError('Please enter the Transaction ID (TrxID) for payment verification.');
      return;
    }
    if (!selectedServiceObj) {
      setOrderError('Please select a valid service.');
      return;
    }
    if (quantity < selectedServiceObj.min || quantity > selectedServiceObj.max) {
      setOrderError(`Quantity must be between ${selectedServiceObj.min} and ${selectedServiceObj.max}.`);
      return;
    }

    setIsSubmitting(true);

    const trackingRef = Math.random().toString(36).substring(2, 8).toUpperCase();
    const payload = {
      ref: trackingRef,
      type: 'payment',
      platform: selectedServiceObj.platform,
      service: selectedServiceObj.name,
      qty: quantity,
      link: targetLink,
      method: paymentMethod,
      sender: senderNumber,
      trx: trxId,
      total: calculatedCharge,
    };

    try {
      if (appsScriptUrl) {
        await fetch(appsScriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      const newOrderRecord = {
        orderId: `SB-${Math.floor(10000 + Math.random() * 90000)}`,
        ref: trackingRef,
        platform: selectedServiceObj.platform,
        serviceName: selectedServiceObj.name,
        link: targetLink,
        quantity,
        charge: calculatedCharge,
        method: paymentMethod,
        sender: senderNumber,
        trx: trxId,
        date: new Date().toISOString().split('T')[0],
        status: 'Pending verification',
      };

      const updated = [newOrderRecord, ...trackedOrders];
      setTrackedOrders(updated);
      localStorage.setItem('smm_my_orders', JSON.stringify(updated));

      setLastOrderResult(newOrderRecord);
      setTargetLink('');
      setTrxId('');
      setSenderNumber('');
    } catch {
      setOrderError('Network error submitting order to Google Sheet. Saved locally.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTrackSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearchingRemote(true);
    setRemoteOrderStatus(null);

    try {
      const res = await fetch(`${appsScriptUrl}?ref=${encodeURIComponent(searchQuery.trim())}`);
      if (res.ok) {
        const data = await res.json();
        if (data.ok && data.found) {
          setRemoteOrderStatus(data);
        } else {
          setRemoteOrderStatus({ found: false });
        }
      }
    } catch (err) {
      console.warn('Remote tracking search error:', err);
    } finally {
      setIsSearchingRemote(false);
    }
  };

  const navItems: {
    id: 'new-order' | 'orders' | 'services' | 'payment' | 'support' | 'about';
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'new-order', label: 'New Order', icon: <ShoppingCart className="w-4 h-4" /> },
    { id: 'orders', label: 'Order Tracking', icon: <ListOrdered className="w-4 h-4" /> },
    { id: 'services', label: 'Services', icon: <Layers className="w-4 h-4" /> },
    { id: 'payment', label: 'Payment', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'support', label: 'Support', icon: <Headphones className="w-4 h-4" /> },
    { id: 'about', label: 'About', icon: <Info className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#080a16] text-slate-900 dark:text-gray-100 flex flex-col selection:bg-purple-600 selection:text-white relative transition-colors duration-200">
      {/* Subtle Top Ambient Purple Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-14 h-24 bg-gradient-to-b from-purple-600/15 dark:from-purple-700/25 via-fuchsia-600/10 to-transparent z-0" />

      {/* Sticky Top Header Bar (matches mobile & desktop screenshots) */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#191233]/95 backdrop-blur-md border-b border-slate-200 dark:border-purple-500/20 px-3 sm:px-5 h-14 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Hamburger + Brand Logo & Title */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => toggleDrawer(true)}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 dark:bg-[#1e1638] hover:bg-slate-200 dark:hover:bg-[#2d254f] text-slate-800 dark:text-purple-300 border border-slate-200 dark:border-purple-500/30 flex items-center justify-center transition-colors active:scale-95"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            type="button"
            onClick={() => setCurrentTab('new-order')}
            className="flex items-center gap-2 text-left whitespace-nowrap shrink-0"
          >
            <img
              src={logoImg}
              alt="Social Boost Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover border border-purple-500/40 shadow-md shadow-purple-950/30"
            />
            <div className="leading-tight">
              <span className="block font-bold text-sm sm:text-base tracking-tight bg-gradient-to-r from-slate-900 via-purple-700 to-pink-600 dark:from-white dark:via-purple-200 dark:to-pink-300 bg-clip-text text-transparent">
                Social Boost
              </span>
              <span className="block text-[9px] sm:text-[10px] text-purple-600 dark:text-purple-400 font-semibold tracking-wider uppercase">
                SMM Panel
              </span>
            </div>
          </button>
        </div>

        {/* Center: Clean Text Nav Links (Desktop lg+) */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentTab(item.id)}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                currentTab === item.id
                  ? 'text-slate-900 dark:text-white border-fuchsia-500'
                  : 'text-slate-500 dark:text-gray-400 border-transparent hover:text-slate-900 dark:hover:text-gray-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Currency, Theme Switch, Optional Preview Export, Profile Avatar */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {showHtmlExport && (
            <button
              type="button"
              onClick={handleDownloadHtml}
              disabled={isDownloadingHtml}
              title="Download single-file index.html for Cloudflare Pages"
              className="h-8 px-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              {isDownloadingHtml ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">Download HTML</span>
            </button>
          )}

          {/* Currency chips */}
          <div className="flex items-center gap-1 shrink-0">
            <span className="hidden sm:flex w-8 h-8 rounded-xl bg-slate-100 dark:bg-[#262044] border border-slate-200 dark:border-white/10 items-center justify-center text-xs font-bold text-slate-800 dark:text-purple-200">
              ৳
            </span>
            <span className="h-8 px-2 sm:px-2.5 rounded-xl bg-slate-100 dark:bg-[#262044] border border-slate-200 dark:border-white/10 flex items-center justify-center text-[11px] font-bold text-slate-800 dark:text-gray-100">
              <span className="sm:hidden mr-0.5">৳</span>BDT
            </span>
          </div>

          {/* Sun / Moon Theme Toggle Pill */}
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="h-8 w-12 sm:w-14 rounded-full bg-slate-200 dark:bg-[#262044] border border-slate-300 dark:border-white/10 p-0.5 flex items-center justify-between transition-colors shrink-0"
          >
            <span
              className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center transition-all ${
                !isDark
                  ? 'bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-white shadow'
                  : 'text-gray-400'
              }`}
            >
              <Sun className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
            <span
              className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center transition-all ${
                isDark
                  ? 'bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-white shadow'
                  : 'text-slate-500'
              }`}
            >
              <Moon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
          </button>

          {/* Right Profile Icon (matching reference squircle icon) */}
          <button
            type="button"
            onClick={() => setCurrentTab('orders')}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600 p-0.5 shadow-lg shadow-purple-950/40 flex items-center justify-center shrink-0 transition-transform active:scale-95"
            title="Order Tracking"
            aria-label="Order Tracking"
          >
            <div className="w-full h-full bg-white dark:bg-[#16102b] rounded-[10px] flex items-center justify-center">
              <UserCircle className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500 dark:text-pink-400" />
            </div>
          </button>
        </div>
      </header>

      {/* Slide-Out Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className={`fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-200 ${
              isDrawerAnimating ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={() => toggleDrawer(false)}
          />
          <aside
            className={`relative w-72 max-w-[85vw] bg-white dark:bg-[#101325] border-r border-slate-200 dark:border-[#232542] flex flex-col h-full z-10 shadow-2xl transition-transform duration-200 ease-out transform ${
              isDrawerAnimating ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="p-4 border-b border-slate-200 dark:border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={logoImg}
                  alt="Social Boost Logo"
                  className="w-9 h-9 rounded-xl object-cover border border-purple-500/40"
                />
                <div>
                  <h2 className="font-bold text-sm text-slate-900 dark:text-white">Social Boost</h2>
                  <p className="text-[11px] text-slate-500 dark:text-gray-400">SMM Panel Menu</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleDrawer(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-[#181b34] text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 flex items-center justify-center"
                aria-label="Close Menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
              {navItems.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setCurrentTab(tab.id);
                    toggleDrawer(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    currentTab === tab.id
                      ? 'bg-gradient-to-r from-[#7c3aed] to-[#c026d3] text-white shadow-md shadow-purple-700/25'
                      : 'text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-[#171a31]'
                  }`}
                >
                  <span className={currentTab === tab.id ? 'text-white' : 'text-purple-500 dark:text-purple-400'}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-3 sm:px-5 pt-3.5 pb-20 space-y-3.5 sm:space-y-4">
        {/* TAB 1: NEW ORDER */}
        {currentTab === 'new-order' && (
          <div className="space-y-3.5 sm:space-y-4">
            {/* Welcome Section (above social media icons) */}
            <section className="bg-white dark:bg-[#16102b] border border-slate-200 dark:border-purple-500/30 rounded-3xl p-6 md:p-8 shadow-xl">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-3 text-center md:text-left">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200 text-xs font-bold border border-purple-200 dark:border-purple-500/30">
                    <Sparkles className="w-3.5 h-3.5 text-pink-500 dark:text-pink-400" />
                    <span>#1 Trusted Social Media Growth Panel</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                    Supercharge Your Social Media Presence
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-gray-300 max-w-xl leading-relaxed">
                    Get instant, high-quality social media marketing services for Facebook, YouTube, Instagram, and more with lightning-fast delivery and 24/7 support.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById('order-form-section')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-95 text-white font-bold text-xs sm:text-sm shadow-lg shadow-purple-600/30 flex items-center justify-center space-x-2 transition-transform active:scale-95 whitespace-nowrap"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Create New Order</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentTab('orders')}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-[#1e1638] hover:bg-purple-50 dark:hover:bg-purple-900/40 text-purple-700 dark:text-purple-200 font-semibold text-xs sm:text-sm border border-purple-200 dark:border-purple-500/30 flex items-center justify-center space-x-2 transition-colors whitespace-nowrap"
                  >
                    <ListOrdered className="w-4 h-4 text-pink-500 dark:text-pink-400" />
                    <span>Track Orders</span>
                  </button>
                </div>
              </div>
            </section>

            {/* 4x3 Platform Selector Card (Icon-only crisp tiles on mobile, Icon+Text on sm+) */}
            <section className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-2.5 sm:p-3 shadow-sm">
              <div className="grid grid-cols-4 gap-2">
                {platforms.map((plat) => {
                  const isSelected = selectedPlatform === plat.value;
                  return (
                    <button
                      key={plat.name}
                      type="button"
                      onClick={() => setSelectedPlatform(plat.value)}
                      aria-label={plat.name}
                      title={plat.name}
                      className={`h-11 px-2 sm:px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#231d47] dark:bg-gradient-to-r dark:from-[#311b63] dark:to-[#4c1d95] border-purple-400/70 text-white shadow-[0_0_12px_rgba(168,85,247,0.28)]'
                          : 'bg-white hover:bg-slate-50 dark:bg-white sm:dark:bg-[#15182e] sm:dark:hover:bg-[#1b1f3b] border-slate-200 dark:border-white/80 sm:dark:border-white/[0.08] text-slate-800 dark:text-gray-200'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${plat.badgeBg}`}
                      >
                        {plat.icon}
                      </span>
                      <span className="hidden sm:inline truncate">{plat.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Main Two-Column Workspace: Order Form & Service Details */}
            <section id="order-form-section" className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
              {/* LEFT COLUMN: ORDER FORM */}
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-3 sm:p-4 space-y-3 shadow-sm">
                {/* Segmented Control: New Order / Payment Info */}
                <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-slate-100 dark:bg-[#15182e] rounded-2xl border border-slate-200 dark:border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setCurrentTab('new-order')}
                    className="h-11 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#c026d3] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-purple-700/25 whitespace-nowrap"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>New Order</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentTab('payment')}
                    className="h-11 rounded-xl text-slate-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/[0.04] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Wallet className="w-4 h-4 text-purple-500 dark:text-fuchsia-400" />
                    <span>Payment Info</span>
                  </button>
                </div>

                {/* Search for a service */}
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 dark:text-purple-400/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={quickServiceSearch}
                    onChange={(e) => setQuickServiceSearch(e.target.value)}
                    placeholder="Search for a service..."
                    className="w-full h-12 pl-10 pr-9 bg-slate-50 dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.1] rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  {quickServiceSearch && (
                    <button
                      type="button"
                      onClick={() => setQuickServiceSearch('')}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <form onSubmit={handleOrderSubmit} className="space-y-3">
                  {/* 1. Category */}
                  <div className="bg-slate-50 dark:bg-[#14172b] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-3.5 space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#d946ef] text-white text-xs font-bold flex items-center justify-center tabular-nums shrink-0">
                        1
                      </span>
                      <label className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-gray-200">
                        Category
                      </label>
                    </div>
                    <div className="relative flex items-center">
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center absolute left-3 pointer-events-none ${activePlatformBadge.badgeBg}`}
                      >
                        {activePlatformBadge.icon}
                      </span>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full h-12 pl-11 pr-4 bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-xs sm:text-sm font-medium text-slate-900 dark:text-gray-100 focus:outline-none focus:border-purple-500 transition-colors"
                      >
                        {availableCategories.length === 0 ? (
                          <option value="">No Category Found</option>
                        ) : (
                          availableCategories.map((cat) => (
                            <option key={cat} value={cat} className="bg-white dark:bg-[#101325]">
                              {cat}
                            </option>
                          ))
                        )}
                      </select>
                    </div>
                  </div>

                  {/* 2. Service */}
                  <div className="bg-slate-50 dark:bg-[#14172b] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#d946ef] text-white text-xs font-bold flex items-center justify-center tabular-nums shrink-0">
                          2
                        </span>
                        <label className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-gray-200">
                          Service
                        </label>
                      </div>
                      {selectedServiceObj && (
                        <span className="text-[11px] font-mono tabular-nums text-purple-600 dark:text-purple-300 font-semibold">
                          #{selectedServiceObj.id} · ৳{selectedServiceObj.rate}/1k
                        </span>
                      )}
                    </div>
                    {availableServices.length === 0 ? (
                      <div className="w-full h-12 px-4 bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-xs sm:text-sm text-slate-500 dark:text-gray-300 flex items-center">
                        No Service Found
                      </div>
                    ) : (
                      <select
                        value={selectedServiceId}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="w-full h-12 px-3.5 bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-xs sm:text-sm font-medium text-slate-900 dark:text-gray-100 focus:outline-none focus:border-purple-500 transition-colors"
                      >
                        {availableServices.map((s) => (
                          <option key={s.id} value={s.id} className="bg-white dark:bg-[#101325]">
                            #{s.id} — {s.name} (৳{s.rate} / 1k)
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* 3. Link */}
                  <div className="bg-slate-50 dark:bg-[#14172b] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-3.5 space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#d946ef] text-white text-xs font-bold flex items-center justify-center tabular-nums shrink-0">
                        3
                      </span>
                      <label className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-gray-200">
                        Link
                      </label>
                    </div>
                    <input
                      type="url"
                      value={targetLink}
                      onChange={(e) => setTargetLink(e.target.value)}
                      placeholder="Paste your link here"
                      required
                      className="w-full h-12 px-3.5 bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  {/* 4. Quantity */}
                  <div className="bg-slate-50 dark:bg-[#14172b] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-3.5 space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#d946ef] text-white text-xs font-bold flex items-center justify-center tabular-nums shrink-0">
                        4
                      </span>
                      <label className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-gray-200">
                        Quantity
                      </label>
                    </div>
                    <div className="relative">
                      <Hash className="w-4 h-4 text-slate-400 dark:text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="number"
                        min={selectedServiceObj?.min || 100}
                        max={selectedServiceObj?.max || 50000}
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        placeholder="Enter quantity"
                        required
                        className="w-full h-12 pl-9 pr-3.5 bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-xs sm:text-sm font-mono tabular-nums text-slate-900 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                    {selectedServiceObj && (
                      <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums pt-0.5">
                        <button
                          type="button"
                          onClick={() => setQuantity(selectedServiceObj.min)}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.08] hover:border-purple-500/50 text-slate-700 dark:text-gray-300 transition-colors"
                        >
                          Min: {selectedServiceObj.min.toLocaleString()}
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuantity(selectedServiceObj.max)}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.08] hover:border-purple-500/50 text-slate-700 dark:text-gray-300 transition-colors"
                        >
                          Max: {selectedServiceObj.max.toLocaleString()}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* 5. Charge & Payment */}
                  <div className="bg-slate-50 dark:bg-[#14172b] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-3.5 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#d946ef] text-white text-xs font-bold flex items-center justify-center tabular-nums shrink-0">
                        5
                      </span>
                      <label className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-gray-200">
                        Charge &amp; Payment
                      </label>
                    </div>

                    <div className="h-12 px-3.5 bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2 text-slate-500 dark:text-gray-400">
                        <DollarSign className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                        <span className="text-xs font-medium">Total Charge</span>
                      </div>
                      <span className="text-sm sm:text-base font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                        ৳{calculatedCharge.toLocaleString()} BDT
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 dark:text-gray-400 mb-1">
                          Method
                        </label>
                        <select
                          value={paymentMethod}
                          onChange={(e) => setPaymentMethod(e.target.value as 'bkash' | 'nagad')}
                          className="w-full h-11 px-2.5 bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-xs text-slate-900 dark:text-gray-100 focus:outline-none focus:border-purple-500"
                        >
                          <option value="bkash">bKash (01752437830)</option>
                          <option value="nagad">Nagad (01752437830)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 dark:text-gray-400 mb-1">
                          Sender No.
                        </label>
                        <input
                          type="text"
                          value={senderNumber}
                          onChange={(e) => setSenderNumber(e.target.value)}
                          placeholder="01712345678"
                          required
                          className="w-full h-11 px-3 bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-xs font-mono text-slate-900 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 dark:text-gray-400 mb-1">
                          TrxID
                        </label>
                        <input
                          type="text"
                          value={trxId}
                          onChange={(e) => setTrxId(e.target.value)}
                          placeholder="9L82K3..."
                          required
                          className="w-full h-11 px-3 bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-xs font-mono uppercase text-slate-900 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500"
                        />
                      </div>
                    </div>
                  </div>

                  {orderError && (
                    <div className="p-3 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-500/40 rounded-xl flex items-center gap-2 text-red-700 dark:text-red-300 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-500 dark:text-red-400" />
                      <span>{orderError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || !selectedServiceObj}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#c026d3] hover:brightness-110 text-white font-bold text-sm shadow-lg shadow-purple-700/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Order...</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Submit</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* RIGHT COLUMN: SERVICE DETAILS & PAYMENT GUIDE */}
              <div className="space-y-4">
                <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-3 sm:p-4 space-y-4 shadow-sm">
                  {/* Segmented Switcher: Service details / Payment Guide */}
                  <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-slate-100 dark:bg-[#15182e] rounded-2xl border border-slate-200 dark:border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => setRightDetailTab('details')}
                      className={`h-11 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                        rightDetailTab === 'details'
                          ? 'bg-gradient-to-r from-[#7c3aed] to-[#c026d3] text-white shadow-md shadow-purple-700/25'
                          : 'text-slate-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <span>Service details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRightDetailTab('payment-guide')}
                      className={`h-11 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                        rightDetailTab === 'payment-guide'
                          ? 'bg-gradient-to-r from-[#7c3aed] to-[#c026d3] text-white shadow-md shadow-purple-700/25'
                          : 'text-slate-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <span>Payment Guide</span>
                    </button>
                  </div>

                  {rightDetailTab === 'details' ? (
                    <div className="space-y-3.5">
                      {/* EXAMPLE LINK */}
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-gray-400 uppercase">
                          Example Link
                        </p>
                        <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3 flex items-center gap-3">
                          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#d946ef] text-white flex items-center justify-center shrink-0">
                            <Link2 className="w-4 h-4" />
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-gray-200 truncate">
                            {EXAMPLE_LINKS[selectedServiceObj?.platform || 'Facebook'] ||
                              'Put Your Target Link'}
                          </span>
                        </div>
                      </div>

                      {/* MINIMUM & MAXIMUM (2 columns even on mobile) */}
                      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                        <div className="space-y-1.5">
                          <p className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-gray-400 uppercase">
                            Minimum
                          </p>
                          <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3 flex items-center gap-2.5 sm:gap-3">
                            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#d946ef] text-white flex items-center justify-center shrink-0">
                              <ArrowDownToLine className="w-4 h-4" />
                            </span>
                            <span className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                              {selectedServiceObj?.min ?? 0}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-gray-400 uppercase">
                            Maximum
                          </p>
                          <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3 flex items-center gap-2.5 sm:gap-3">
                            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#d946ef] text-white flex items-center justify-center shrink-0">
                              <ArrowUpFromLine className="w-4 h-4" />
                            </span>
                            <span className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                              {selectedServiceObj?.max ?? 0}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* AVERAGE TIME & RATE */}
                      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                        <div className="space-y-1.5">
                          <p className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-gray-400 uppercase">
                            Average Time
                          </p>
                          <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3 flex items-center gap-2.5 sm:gap-3">
                            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#d946ef] text-white flex items-center justify-center shrink-0">
                              <Clock className="w-4 h-4" />
                            </span>
                            <span className="text-xs font-semibold text-slate-800 dark:text-gray-100 leading-snug">
                              {parsedStartTime}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-gray-400 uppercase">
                            Rate / 1,000
                          </p>
                          <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3 flex items-center gap-2.5 sm:gap-3">
                            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#d946ef] text-white flex items-center justify-center shrink-0">
                              <DollarSign className="w-4 h-4" />
                            </span>
                            <span className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                              ৳{selectedServiceObj?.rate ?? 0}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* DESCRIPTION */}
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-gray-400 uppercase">
                          Description
                        </p>
                        <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3.5 space-y-2.5 text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                          <p className="font-semibold text-slate-900 dark:text-white">
                            {selectedServiceObj?.name || 'No service selected'}
                          </p>
                          <p>
                            {selectedServiceObj?.details ||
                              'Select a platform and service to view full delivery details.'}
                          </p>
                          <div className="pt-2 border-t border-slate-200 dark:border-white/[0.07] flex items-center justify-between gap-2 text-[11px]">
                            <span className="text-slate-500 dark:text-gray-400">
                              bKash / Nagad Personal:
                            </span>
                            <button
                              type="button"
                              onClick={() => copyPhoneNumber('bkash')}
                              className="font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:opacity-80 flex items-center gap-1.5"
                            >
                              <span>01752437830</span>
                              {copiedNumber === 'bkash' ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* PAYMENT GUIDE INSIDE RIGHT PANEL */
                    <div className="space-y-3">
                      <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3.5 flex items-center justify-between gap-3">
                        <div>
                          <span className="text-[11px] text-slate-500 dark:text-gray-400 block">
                            bKash / Nagad Personal (Send Money)
                          </span>
                          <span className="text-base font-mono font-bold text-emerald-600 dark:text-emerald-400">
                            01752437830
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyPhoneNumber('bkash')}
                          className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-gray-200 hover:border-purple-500/50 flex items-center gap-1.5"
                        >
                          {copiedNumber === 'bkash' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3.5 space-y-2 text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                        <p className="font-semibold text-slate-900 dark:text-white">
                          How to Pay &amp; Verify:
                        </p>
                        <ol className="list-decimal list-inside space-y-1.5">
                          <li>
                            Open <strong className="text-slate-900 dark:text-white">bKash</strong> or{' '}
                            <strong className="text-slate-900 dark:text-white">Nagad</strong> and
                            select{' '}
                            <strong className="text-slate-900 dark:text-white">Send Money</strong>.
                          </li>
                          <li>
                            Send{' '}
                            <strong className="text-purple-600 dark:text-fuchsia-300 font-mono tabular-nums">
                              ৳{calculatedCharge.toLocaleString()} BDT
                            </strong>{' '}
                            to{' '}
                            <strong className="text-emerald-600 dark:text-emerald-400 font-mono">
                              01752437830
                            </strong>
                            .
                          </li>
                          <li>
                            Copy your{' '}
                            <strong className="text-slate-900 dark:text-white">TrxID</strong> from
                            the SMS receipt.
                          </li>
                          <li>
                            Enter your{' '}
                            <strong className="text-slate-900 dark:text-white">Sender No.</strong>{' '}
                            and <strong className="text-slate-900 dark:text-white">TrxID</strong>{' '}
                            and click{' '}
                            <strong className="text-slate-900 dark:text-white">Submit</strong>.
                          </li>
                        </ol>
                      </div>
                    </div>
                  )}
                </div>

                {/* Live Submission Confirmation Card */}
                {lastOrderResult && (
                  <div className="bg-emerald-50 dark:bg-[#111e21] border border-emerald-300 dark:border-emerald-500/35 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-emerald-200 dark:border-emerald-500/20 pb-2.5">
                      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs sm:text-sm">
                        <CheckCircle className="w-4 h-4" />
                        <span>Order &amp; Payment Submitted</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                        Ref: {lastOrderResult.ref}
                      </span>
                    </div>
                    <div className="text-xs space-y-1 text-slate-700 dark:text-gray-300">
                      <p>
                        <span className="text-slate-500 dark:text-gray-400">Service:</span>{' '}
                        <strong className="text-slate-900 dark:text-white">
                          {lastOrderResult.serviceName}
                        </strong>
                      </p>
                      <p>
                        <span className="text-slate-500 dark:text-gray-400">Quantity:</span>{' '}
                        <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                          {lastOrderResult.quantity.toLocaleString()}
                        </strong>{' '}
                        · <span className="text-slate-500 dark:text-gray-400">Charge:</span>{' '}
                        <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                          ৳{lastOrderResult.charge} BDT
                        </strong>
                      </p>
                      <p>
                        <span className="text-slate-500 dark:text-gray-400">TrxID:</span>{' '}
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">
                          {lastOrderResult.trx}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery(lastOrderResult.ref);
                        setCurrentTab('orders');
                      }}
                      className="w-full h-10 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                    >
                      Track Order Status
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Bottom Two-Column Section: "Please follow" & "How to place an order" */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
              {/* LEFT: PLEASE FOLLOW */}
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-sm">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-white/[0.07]">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] text-white flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Please follow
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-gray-400">
                        Read this before you place an order
                      </p>
                    </div>
                  </div>

                  {/* 4 Guarantee Cards (2 columns even on mobile) */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-rose-50 dark:bg-[#21121b] border border-rose-200 dark:border-rose-500/25 border-t-2 border-t-rose-500 rounded-xl p-3 space-y-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        No Refill
                      </h4>
                      <p className="text-[11px] text-slate-600 dark:text-gray-300">
                        There is no guarantee in any case
                      </p>
                    </div>
                    <div className="bg-sky-50 dark:bg-[#111b2d] border border-sky-200 dark:border-sky-500/25 border-t-2 border-t-sky-500 rounded-xl p-3 space-y-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">Refill</h4>
                      <p className="text-[11px] text-slate-600 dark:text-gray-300">
                        If it drops, you get it back
                      </p>
                    </div>
                    <div className="bg-emerald-50 dark:bg-[#10221d] border border-emerald-200 dark:border-emerald-500/25 border-t-2 border-t-emerald-500 rounded-xl p-3 space-y-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        Nondrop
                      </h4>
                      <p className="text-[11px] text-slate-600 dark:text-gray-300">
                        Best quality service
                      </p>
                    </div>
                    <div className="bg-amber-50 dark:bg-[#231c11] border border-amber-200 dark:border-amber-500/25 border-t-2 border-t-amber-500 rounded-xl p-3 space-y-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        Lifetime
                      </h4>
                      <p className="text-[11px] text-slate-600 dark:text-gray-300">
                        Service with full guarantee
                      </p>
                    </div>
                  </div>

                  {/* Important Link Warning */}
                  <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3.5 text-xs text-slate-700 dark:text-gray-300 leading-relaxed flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p>
                        The order is marked as completed if the link is changed, hidden, or the
                        account is blocked.
                      </p>
                      <p className="text-slate-500 dark:text-gray-400">
                        If you order with a wrong link, you will not get a refill or refund.
                      </p>
                    </div>
                  </div>

                  {/* Order Quantity Examples (2 columns even on mobile) */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Order quantity like this</span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-mono tabular-nums text-slate-700 dark:text-gray-300">
                        100, 200, 300, 500, 10000
                      </p>
                    </div>

                    <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-rose-600 dark:text-rose-400">
                        <XCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Not like this</span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-mono tabular-nums text-slate-500 dark:text-gray-400">
                        55, 61, 77, 122, 788, 1023, 5079
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Pink-Purple Banner */}
                <div className="rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] px-4 py-3 text-xs font-semibold text-white flex items-center gap-2.5">
                  <Award className="w-4 h-4 shrink-0 text-amber-200" />
                  <span>
                    Use 100% Non Drop and Lifetime Guaranteed services for the best support.
                  </span>
                </div>
              </div>

              {/* RIGHT: HOW TO PLACE AN ORDER + METRICS */}
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-5 shadow-sm">
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-white/[0.07]">
                    How to place an order
                  </h3>

                  <div className="space-y-4">
                    {[
                      {
                        num: '01',
                        title: 'Choose a category',
                        desc: 'Pick the platform and type of service you need.',
                      },
                      {
                        num: '02',
                        title: 'Select a service',
                        desc: 'Check the rate, minimum, maximum and guarantee on the right.',
                      },
                      {
                        num: '03',
                        title: 'Paste your link',
                        desc: 'Use the exact public link of your profile or post.',
                      },
                      {
                        num: '04',
                        title: 'Enter quantity and order',
                        desc: 'The charge is calculated for you before you submit.',
                      },
                    ].map((step) => (
                      <div key={step.num} className="flex items-start gap-3.5">
                        <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#c026d3] text-white text-xs font-bold font-mono tabular-nums flex items-center justify-center shrink-0 shadow-sm">
                          {step.num}
                        </span>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                            {step.title}
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-gray-400 mt-0.5 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Panel Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-slate-200 dark:border-white/[0.07]">
                  <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.06] rounded-xl p-2.5 text-center">
                    <div className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                      {siteStats.ordersCompleted}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-gray-400 mt-0.5">
                      Orders Completed
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.06] rounded-xl p-2.5 text-center">
                    <div className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                      {siteStats.activeServices}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-gray-400 mt-0.5">
                      Active Services
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.06] rounded-xl p-2.5 text-center">
                    <div className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                      {siteStats.activeUsers}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-gray-400 mt-0.5">
                      Active Users
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.06] rounded-xl p-2.5 text-center">
                    <div className="text-sm font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                      {siteStats.satisfaction}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-gray-400 mt-0.5">
                      Satisfaction
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: ORDER TRACKING */}
        {currentTab === 'orders' && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-4 shadow-sm">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Order Tracking</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 mt-1">
                  Enter your Tracking Reference Code (e.g. A4F892) to check real-time status.
                </p>
              </div>
              <form onSubmit={handleTrackSearch} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter Tracking Code / Ref..."
                    className="w-full h-11 pl-10 pr-4 bg-slate-50 dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-sm font-mono uppercase text-slate-900 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSearchingRemote}
                  className="h-11 px-6 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#c026d3] text-white text-xs font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  {isSearchingRemote ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                  <span>Search Order</span>
                </button>
              </form>
            </div>

            {remoteOrderStatus && (
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-3 shadow-sm">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wider">
                  Lookup Result
                </h3>
                {remoteOrderStatus.found ? (
                  <div className="bg-slate-50 dark:bg-[#15182e] border border-emerald-500/30 rounded-xl p-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-gray-400">Order No</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white">
                        {remoteOrderStatus.orderNo}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-gray-400">Service</span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {remoteOrderStatus.service}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-gray-400">Quantity</span>
                      <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                        {remoteOrderStatus.qty?.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-gray-400">Status</span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {remoteOrderStatus.status}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-500/30 rounded-xl text-amber-700 dark:text-amber-300 text-xs">
                    No order found with reference &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            )}

            <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-3 shadow-sm">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wider">
                Recent Submissions ({trackedOrders.length})
              </h3>
              {trackedOrders.length === 0 ? (
                <div className="py-10 text-center text-slate-500 dark:text-gray-400 text-sm">
                  No local orders recorded yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {trackedOrders.map((ord, idx) => (
                    <div
                      key={ord.orderId + idx}
                      className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.07] rounded-xl p-4 space-y-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/[0.07] pb-2">
                        <span className="font-mono font-bold text-purple-600 dark:text-purple-300">
                          Ref: {ord.ref}
                        </span>
                        <span className="text-amber-600 dark:text-amber-300 font-medium">
                          {ord.status}
                        </span>
                      </div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {ord.serviceName}
                      </p>
                      <p className="text-slate-500 dark:text-gray-400 truncate">{ord.link}</p>
                      <div className="flex items-center justify-between pt-1 text-slate-700 dark:text-gray-300 font-mono tabular-nums">
                        <span>Qty: {Number(ord.quantity).toLocaleString()}</span>
                        <span>৳{ord.charge} BDT</span>
                        <span className="text-emerald-600 dark:text-emerald-400">{ord.trx}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: SERVICES LIST */}
        {currentTab === 'services' && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Services &amp; Pricing
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                    Live rates per 1,000 units synced automatically.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fetchServicesFromBackend(appsScriptUrl)}
                  className="h-9 px-3.5 rounded-xl bg-slate-100 dark:bg-[#15182e] hover:bg-slate-200 dark:hover:bg-[#1b1f3b] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-gray-200 flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingServices ? 'animate-spin' : ''}`} />
                  <span>Sync Now</span>
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={serviceSearchTerm}
                    onChange={(e) => setServiceSearchTerm(e.target.value)}
                    placeholder="Search services..."
                    className="w-full h-11 pl-10 pr-4 bg-slate-50 dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-sm text-slate-900 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <select
                  value={servicePlatformFilter}
                  onChange={(e) => setServicePlatformFilter(e.target.value)}
                  className="h-11 px-4 bg-slate-50 dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/[0.09] rounded-xl text-sm text-slate-900 dark:text-gray-100 focus:outline-none focus:border-purple-500"
                >
                  <option value="All">All Platforms</option>
                  {platforms
                    .filter((p) => p.value !== 'All')
                    .map((p) => (
                      <option key={p.name} value={p.value}>
                        {p.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {services
                .filter((s) => {
                  const matchPlat = matchesPlatform(s.platform, servicePlatformFilter);
                  const q = serviceSearchTerm.toLowerCase();
                  const matchName =
                    !q || s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
                  return matchPlat && matchName;
                })
                .map((s) => (
                  <div
                    key={s.id}
                    className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-4 flex flex-col justify-between space-y-3 shadow-sm"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-purple-600 dark:text-purple-300 font-medium">
                          #{s.id} · {s.platform} · {s.category}
                        </span>
                        <span className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                          ৳{s.rate} / 1k
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{s.name}</h4>
                      {s.details && (
                        <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                          {s.details}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-white/[0.07] text-xs">
                      <span className="font-mono tabular-nums text-slate-500 dark:text-gray-400">
                        Min {s.min.toLocaleString()} · Max {s.max.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPlatform(s.platform);
                          setSelectedCategory(s.category);
                          setSelectedServiceId(s.id.toString());
                          setQuantity(s.min);
                          setCurrentTab('new-order');
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#c026d3] text-white font-semibold"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 4: PAYMENT INFO */}
        {currentTab === 'payment' && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-2 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Payment Information
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400">
                Send Money in BDT to our official bKash or Nagad Personal number and submit your
                TrxID on the New Order form.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      bKash Personal
                    </h3>
                    <p className="text-xs text-pink-600 dark:text-pink-400">Send Money Only</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-pink-100 dark:bg-pink-600/20 text-pink-700 dark:text-pink-300 font-bold text-xs">
                    bK
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.08] rounded-xl p-3.5 flex items-center justify-between">
                  <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    01752437830
                  </span>
                  <button
                    type="button"
                    onClick={() => copyPhoneNumber('bkash')}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-gray-200 flex items-center gap-1.5"
                  >
                    {copiedNumber === 'bkash' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedNumber === 'bkash' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      Nagad Personal
                    </h3>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Send Money Only</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-orange-100 dark:bg-orange-600/20 text-orange-700 dark:text-orange-300 font-bold text-xs">
                    Ng
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-[#15182e] border border-slate-200 dark:border-white/[0.08] rounded-xl p-3.5 flex items-center justify-between">
                  <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    01752437830
                  </span>
                  <button
                    type="button"
                    onClick={() => copyPhoneNumber('nagad')}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0c0f1e] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-gray-200 flex items-center gap-1.5"
                  >
                    {copiedNumber === 'nagad' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedNumber === 'nagad' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SUPPORT */}
        {currentTab === 'support' && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-1 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                24/7 Customer Support
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400">
                Contact our support team directly on WhatsApp, Telegram, or Facebook.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-600/20 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <MessageCircle className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                      WhatsApp Support
                    </h3>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">
                      01931457789
                    </p>
                  </div>
                </div>
                <a
                  href="https://wa.me/8801931457789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-10 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp (+8801931457789)</span>
                </a>
              </div>

              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-600/20 border border-sky-200 dark:border-sky-500/30 flex items-center justify-center text-sky-600 dark:text-sky-400">
                    <Send className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                      Telegram Support
                    </h3>
                    <p className="text-xs text-sky-600 dark:text-sky-400">@Social_Boost10</p>
                  </div>
                </div>
                <a
                  href="https://t.me/Social_Boost10"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-10 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Message @Social_Boost10</span>
                </a>
              </div>

              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-cyan-100 dark:bg-cyan-600/20 border border-cyan-200 dark:border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                    <ExternalLink className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                      Telegram Channel
                    </h3>
                    <p className="text-xs text-cyan-600 dark:text-cyan-400">
                      @SocialBoost99 · Updates &amp; Offers
                    </p>
                  </div>
                </div>
                <a
                  href="https://t.me/SocialBoost99"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-10 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Join Telegram Channel</span>
                </a>
              </div>

              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-600/20 border border-blue-200 dark:border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <ExternalLink className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                      Facebook Page
                    </h3>
                    <p className="text-xs text-blue-600 dark:text-blue-400">
                      Official Social Boost Page
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.facebook.com/profile.php?id=61595163920383"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-10 rounded-xl bg-[#1877F2] hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Visit Facebook Page</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ABOUT */}
        {currentTab === 'about' && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-5 sm:p-6 space-y-3 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                About Social Boost SMM Panel
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed max-w-3xl">
                Social Boost is a fast, reliable Social Media Marketing panel built for creators,
                brands, and businesses in Bangladesh and worldwide. Pay directly in BDT via bKash
                or Nagad Send Money with zero password required—only your public link.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-4 space-y-2 shadow-sm">
                <TrendingUp className="w-5 h-5 text-purple-500 dark:text-purple-400" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Fast Delivery</h3>
                <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                  Orders begin processing shortly after TrxID verification.
                </p>
              </div>
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-4 space-y-2 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                  No Password Needed
                </h3>
                <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                  Only your public profile, post, or video link is required.
                </p>
              </div>
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-4 space-y-2 shadow-sm">
                <Wallet className="w-5 h-5 text-pink-500 dark:text-pink-400" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                  bKash &amp; Nagad BDT
                </h3>
                <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                  Pay exact BDT amounts via Send Money with instant calculation.
                </p>
              </div>
              <div className="bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-4 space-y-2 shadow-sm">
                <Headphones className="w-5 h-5 text-sky-500 dark:text-sky-400" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">24/7 Support</h3>
                <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                  Reach us anytime on WhatsApp or Telegram for order assistance.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Customer Reviews Section in Bengali */}
        <section className="pt-4 border-t border-slate-200 dark:border-white/[0.07] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                আমাদের কাস্টমার রিভিউ
              </h2>
              <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                গ্রাহকদের বাস্তব অভিজ্ঞতা দেখতে বাম দিকে সোয়াইপ করুন অথবা অ্যারো বাটনে ক্লিক করুন।
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-end">
              <button
                type="button"
                onClick={() => scrollToReview(activeReviewIndex - 1)}
                disabled={activeReviewIndex === 0}
                aria-label="Previous review"
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#101325] hover:bg-slate-100 dark:hover:bg-[#15182e] border border-slate-200 dark:border-[#232542] text-slate-700 dark:text-gray-200 flex items-center justify-center disabled:opacity-35"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToReview(activeReviewIndex + 1)}
                disabled={activeReviewIndex === customerReviews.length - 1}
                aria-label="Next review"
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#101325] hover:bg-slate-100 dark:hover:bg-[#15182e] border border-slate-200 dark:border-[#232542] text-slate-700 dark:text-gray-200 flex items-center justify-center disabled:opacity-35"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={reviewsTrackRef}
            onScroll={handleReviewsScroll}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {customerReviews.map((review, idx) => (
              <div
                key={idx}
                className="w-[86%] sm:w-[48%] lg:w-[32%] shrink-0 snap-start bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#232542] rounded-2xl p-4 flex flex-col justify-between space-y-3 shadow-sm"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex text-amber-400 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-400 dark:text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                      Verified Buyer
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  <div className="text-[11px] text-slate-500 dark:text-gray-400">
                    <span>{review.service}</span>
                    <span className="mx-1.5">·</span>
                    <span>{review.timeAgo}</span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-200 dark:border-white/[0.07] flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-full bg-gradient-to-tr ${review.avatarGradient} flex items-center justify-center font-bold text-white text-xs shrink-0`}
                  >
                    {review.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                      {review.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-gray-400">
                      {review.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-[#0d1020] border-t border-slate-200 dark:border-white/[0.07] py-5 text-center text-xs text-slate-500 dark:text-gray-400 mt-auto">
        <p>© {new Date().getFullYear()} Social Boost SMM Panel. All rights reserved.</p>
      </footer>

      {/* Floating 24/7 Live Support Widget */}
      {!supportWidgetDismissed && (
        <div className="fixed bottom-3.5 right-3.5 z-40 flex flex-col items-end gap-2">
          {supportWidgetOpen && (
            <div className="w-60 bg-white dark:bg-[#101325] border border-slate-200 dark:border-[#2b2d52] rounded-2xl p-3.5 shadow-2xl space-y-2.5">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/[0.08] pb-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  24/7 Live Support
                </span>
                <button
                  type="button"
                  onClick={() => setSupportWidgetOpen(false)}
                  className="text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  aria-label="Close support menu"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <a
                href="https://wa.me/8801931457789"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp (+8801931457789)</span>
              </a>
              <a
                href="https://t.me/Social_Boost10"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Telegram (@Social_Boost10)</span>
              </a>
            </div>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={() => setSupportWidgetOpen((v) => !v)}
              className="h-10 pl-2 pr-3.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] hover:brightness-110 text-white shadow-lg shadow-blue-900/40 flex items-center gap-2 transition-transform active:scale-95"
            >
              <span className="w-7 h-7 rounded-full bg-white text-[#2563eb] flex items-center justify-center">
                <Headphones className="w-4 h-4" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[11px] font-bold">Support</span>
                <span className="block text-[9px] text-blue-100">24/7 Live</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSupportWidgetDismissed(true)}
              aria-label="Hide support button"
              className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] shadow"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
