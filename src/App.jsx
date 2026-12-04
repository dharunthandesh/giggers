import React, { useState, useMemo } from 'react';
import {
  INITIAL_USER,
  AVAILABLE_JOBS,
  INITIAL_CONFIRMED_JOBS,
  INITIAL_COMPLETED_JOBS,
  INITIAL_ONGOING_JOBS,
  INITIAL_TRANSACTIONS,
  INITIAL_CHATS,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';
import { AppShell } from './components/AppShell';
import { LinkBankPopup } from './components/LinkBankPopup';
import { LoginAsScreen } from './screens/LoginAsScreen';
import { WorkerLoginScreen } from './screens/WorkerLoginScreen';
import { OtpVerifyScreen } from './screens/OtpVerifyScreen';
import { HomeScreen } from './screens/HomeScreen';
import { JobDetailsScreen } from './screens/JobDetailsScreen';
import { MyJobsScreen } from './screens/MyJobsScreen';
import { WorkStepsScreen } from './screens/WorkStepsScreen';
import { EarningsScreen } from './screens/EarningsScreen';
import { MessagesScreen } from './screens/MessagesScreen';
import { ChatScreen } from './screens/ChatScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SupportScreen } from './screens/SupportScreen';

export function App() {
  // Screen routing state
  const [screen, setScreen] = useState('login-as'); // 'login-as' | 'worker-login' | 'otp' | 'home' | 'job-details' | 'my-jobs' | 'work-steps' | 'earnings' | 'messages' | 'chat' | 'notifications' | 'profile' | 'support'
  const [prevScreen, setPrevScreen] = useState('home');
  const [myJobsTab, setMyJobsTab] = useState('application');

  // Auth & User
  const [phone, setPhone] = useState('9876543210');
  const [user, setUser] = useState(INITIAL_USER);
  const [darkMode, setDarkMode] = useState(false);

  // Bank Popup state (shown once after login until dismissed or linked)
  const [showBankPopup, setShowBankPopup] = useState(false);
  const [bankPopupShownOnce, setBankPopupShownOnce] = useState(false);
  const [linkedAccount, setLinkedAccount] = useState(null);

  // Jobs state
  const [jobs, setJobs] = useState(AVAILABLE_JOBS);
  const [selectedJobId, setSelectedJobId] = useState('job-3');
  const [openApplyOnLoad, setOpenApplyOnLoad] = useState(false);
  const [confirmedJobs] = useState(INITIAL_CONFIRMED_JOBS);
  const [completedJobs, setCompletedJobs] = useState(INITIAL_COMPLETED_JOBS);
  const [ongoingJobs, setOngoingJobs] = useState(INITIAL_ONGOING_JOBS);
  const [activePipelineJobId, setActivePipelineJobId] = useState('ong-1');

  // Wallet state
  const [balance, setBalance] = useState(4200);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);

  // Messages state
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [selectedChatId, setSelectedChatId] = useState('chat-balaji');

  // Notifications state
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const appliedJobs = useMemo(() => jobs.filter((j) => j.applied), [jobs]);
  const selectedJob = useMemo(
    () => jobs.find((j) => j.id === selectedJobId) || jobs[2],
    [jobs, selectedJobId]
  );
  const selectedChat = useMemo(
    () => chats.find((c) => c.id === selectedChatId) || chats[0],
    [chats, selectedChatId]
  );
  const activePipelineJob = useMemo(
    () => ongoingJobs.find((j) => j.id === activePipelineJobId) || ongoingJobs[0],
    [ongoingJobs, activePipelineJobId]
  );

  const unreadMessagesCount = useMemo(
    () => chats.reduce((acc, c) => acc + (c.unread || 0), 0),
    [chats]
  );
  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const navigate = (nextScreen) => {
    setPrevScreen(screen);
    setScreen(nextScreen);
  };

  const handleVerifiedLogin = () => {
    setScreen('home');
    if (!bankPopupShownOnce && !linkedAccount) {
      setTimeout(() => {
        setShowBankPopup(true);
        setBankPopupShownOnce(true);
      }, 450);
    }
  };

  const handleApplyJob = (jobId, extraAmount = 0) => {
    const target = jobs.find((j) => j.id === jobId);
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, applied: true, pay: j.pay + extraAmount } : j
      )
    );
    if (target) {
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          icon: 'job',
          title: 'Application sent',
          body: `Your application for ${target.title} is waiting for the client.`,
          date: 'Today',
          unread: true,
        },
        ...prev,
      ]);
    }
  };

  const handleCancelApplication = (jobId) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, applied: false } : j)));
  };

  const handleRateClient = (compId, stars) => {
    setCompletedJobs((prev) =>
      prev.map((c) => (c.id === compId ? { ...c, clientRating: stars } : c))
    );
  };

  const handleCompletePipelineStep = (jobId, taskId) => {
    setOngoingJobs((prev) =>
      prev.map((job) => {
        if (job.id !== jobId) return job;
        const idx = job.tasks.findIndex((t) => t.id === taskId);
        const updatedTasks = job.tasks.map((t, i) => {
          if (i === idx) return { ...t, status: 'verified' };
          if (i === idx + 1 && t.status === 'locked') return { ...t, status: 'active' };
          return t;
        });
        return { ...job, tasks: updatedTasks };
      })
    );
  };

  const handleWithdraw = (amount) => {
    setBalance((b) => Math.max(0, b - amount));
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: linkedAccount
          ? `Withdrawal to ${linkedAccount.type}`
          : 'Withdrawal to UPI',
        date: 'Just now',
        amount: `-₹${amount}`,
        type: 'debit',
        status: 'pending',
      },
      ...prev,
    ]);
  };

  const handleOpenChat = (chatId) => {
    setSelectedChatId(chatId);
    setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, unread: 0 } : c)));
    navigate('chat');
  };

  const handleSendMessage = (chatId, text) => {
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              lastTime: nowTime,
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, sender: 'me', text, time: nowTime, read: true },
              ],
            }
          : c
      )
    );
  };

  const handleDeleteChat = (chatId) => {
    setChats((prev) => prev.filter((c) => c.id !== chatId));
  };

  const getActiveNav = () => {
    if (screen === 'home' || screen === 'job-details' || screen === 'notifications') return 'home';
    if (screen === 'my-jobs' || screen === 'work-steps') return 'my-jobs';
    if (screen === 'earnings') return 'earnings';
    if (screen === 'messages' || screen === 'chat') return 'messages';
    if (screen === 'profile' || screen === 'support') return 'profile';
    return 'home';
  };

  // Auth Screens (01, 02, 03)
  if (screen === 'login-as') {
    return (
      <LoginAsScreen
        onSelectWorker={() => setScreen('worker-login')}
        onOpenSupport={() => {
          setPrevScreen('login-as');
          setScreen('support');
        }}
      />
    );
  }

  if (screen === 'worker-login') {
    return (
      <WorkerLoginScreen
        phone={phone}
        setPhone={setPhone}
        onBack={() => setScreen('login-as')}
        onSendOtp={() => setScreen('otp')}
      />
    );
  }

  if (screen === 'otp') {
    return (
      <OtpVerifyScreen
        phone={phone}
        onBack={() => setScreen('worker-login')}
        onVerified={handleVerifiedLogin}
      />
    );
  }

  const hideBottomNav =
    screen === 'job-details' || screen === 'chat' || screen === 'support';
  const hideGiggy = screen === 'support' || screen === 'chat' || screen === 'job-details';

  const getGiggyHint = () => {
    switch (screen) {
      case 'home':
        return 'Tap any gig to apply! 👇';
      case 'my-jobs':
        return 'Track your shifts here 💼';
      case 'work-steps':
        return 'Complete steps to get paid ✅';
      case 'earnings':
        return 'Withdraw anytime! 💰';
      case 'messages':
        return 'Chat with clients here 💬';
      case 'notifications':
        return 'Stay updated on gigs 🔔';
      case 'profile':
        return 'Need help? Ask me! 👋';
      default:
        return 'Need help? Ask Giggy!';
    }
  };

  return (
    <>
      <AppShell
        activeNav={getActiveNav()}
        onNavigate={(nav) => {
          if (nav === 'my-jobs') setMyJobsTab('application');
          navigate(nav);
        }}
        unreadMessagesCount={unreadMessagesCount}
        user={user}
        darkMode={darkMode}
        giggyHint={getGiggyHint()}
        hideBottomNav={hideBottomNav}
        hideGiggy={hideGiggy}
      >
        {screen === 'home' && (
          <HomeScreen
            jobs={jobs}
            user={user}
            unreadNotificationsCount={unreadNotificationsCount}
            onOpenJob={(jobId) => {
              setSelectedJobId(jobId);
              setOpenApplyOnLoad(false);
              navigate('job-details');
            }}
            onOpenNotifications={() => navigate('notifications')}
            onOpenProfile={() => navigate('profile')}
          />
        )}

        {screen === 'job-details' && (
          <JobDetailsScreen
            key={`${selectedJob.id}-${openApplyOnLoad}`}
            job={selectedJob}
            initialShowApply={openApplyOnLoad}
            onBack={() => setScreen('home')}
            onOpenProfile={() => navigate('profile')}
            onApplyJob={handleApplyJob}
            onGoToMyJobs={() => {
              setMyJobsTab('application');
              setScreen('my-jobs');
            }}
          />
        )}

        {screen === 'my-jobs' && (
          <MyJobsScreen
            key={myJobsTab}
            initialTab={myJobsTab}
            appliedJobs={appliedJobs}
            confirmedJobs={confirmedJobs}
            completedJobs={completedJobs}
            ongoingJobs={ongoingJobs}
            onCancelApplication={handleCancelApplication}
            onOpenPipeline={() => {
              setActivePipelineJobId('ong-1');
              navigate('work-steps');
            }}
            onOpenJobDetails={(id) => {
              setSelectedJobId(id);
              navigate('job-details');
            }}
            onOpenClientChat={handleOpenChat}
            onOpenTeamChat={handleOpenChat}
            onRateClient={handleRateClient}
            onOpenProfile={() => navigate('profile')}
          />
        )}

        {screen === 'work-steps' && (
          <WorkStepsScreen
            job={activePipelineJob}
            onBack={() => {
              setMyJobsTab('ongoing');
              setScreen('my-jobs');
            }}
            onCompleteStep={handleCompletePipelineStep}
          />
        )}

        {screen === 'earnings' && (
          <EarningsScreen
            balance={balance}
            transactions={transactions}
            linkedAccount={linkedAccount}
            onBack={() => setScreen('home')}
            onOpenProfile={() => navigate('profile')}
            onOpenLinkBank={() => setShowBankPopup(true)}
            onWithdraw={handleWithdraw}
          />
        )}

        {screen === 'messages' && (
          <MessagesScreen
            chats={chats}
            onOpenChat={handleOpenChat}
            onDeleteChat={handleDeleteChat}
            onOpenProfile={() => navigate('profile')}
          />
        )}

        {screen === 'chat' && (
          <ChatScreen
            chat={selectedChat}
            onBack={() => setScreen('messages')}
            onSendMessage={handleSendMessage}
            onOpenProfile={() => navigate('profile')}
          />
        )}

        {screen === 'notifications' && (
          <NotificationsScreen
            notifications={notifications}
            city={user.city}
            onBack={() => setScreen('home')}
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
            }
            onClearAll={() => setNotifications([])}
            onDeleteOne={(id) =>
              setNotifications((prev) => prev.filter((n) => n.id !== id))
            }
            onOpenProfile={() => navigate('profile')}
          />
        )}

        {screen === 'profile' && (
          <ProfileScreen
            user={user}
            onUpdateUser={(patch) => setUser((u) => ({ ...u, ...patch }))}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((d) => !d)}
            onOpenEarnings={() => navigate('earnings')}
            onOpenSupport={() => navigate('support')}
            onLogout={() => setScreen('login-as')}
          />
        )}

        {screen === 'support' && (
          <SupportScreen
            userName={user.name}
            onBack={() =>
              setScreen(prevScreen === 'support' ? 'home' : prevScreen || 'home')
            }
          />
        )}
      </AppShell>

      <LinkBankPopup
        isOpen={showBankPopup}
        onClose={() => setShowBankPopup(false)}
        onLinked={(acc) => {
          setLinkedAccount(acc);
          setShowBankPopup(false);
        }}
      />
    </>
  );
}

export default App;
