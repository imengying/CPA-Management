import { useEffect } from 'react';
import { Outlet, createHashRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { LoginRevealVeil } from '@/components/common/LoginRevealVeil';
import { LoginPage } from '@/pages/LoginPage';
import { NotificationContainer } from '@/components/common/NotificationContainer';
import { ConfirmationModal } from '@/components/common/ConfirmationModal';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProtectedRoute } from '@/router/ProtectedRoute';
import { useLanguageStore, useNotificationStore, useThemeStore } from '@/stores';
import i18n from '@/i18n';

function RootShell() {
  // 登出/切会话时丢弃通知退出动画与确认弹窗。
  const sessionRevision = useNotificationStore((state) => state.sessionRevision);
  return (
    <>
      <NotificationContainer key={sessionRevision} />
      <ConfirmationModal />
      <Outlet />
      <LoginRevealVeil />
    </>
  );
}

const router = createHashRouter([
  {
    element: <RootShell />,
    children: [
      { path: '/login', element: <LoginPage /> },
      {
        path: '/*',
        element: (
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

function App() {
  const initializeTheme = useThemeStore((state) => state.initializeTheme);
  const language = useLanguageStore((state) => state.language);

  useEffect(() => {
    const cleanupTheme = initializeTheme();
    return cleanupTheme;
  }, [initializeTheme]);

  useEffect(() => {
    void i18n.changeLanguage(language);
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <RouterProvider router={router} />;
}

export default App;
