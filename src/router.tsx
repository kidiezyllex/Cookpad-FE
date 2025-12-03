import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import HomePage from '@pages/page';
import ChangePasswordPage from '@pages/auth/change-password/page';
import ForgotPasswordPage from '@pages/auth/forgot-password/page';
import OtpPage from '@pages/auth/otp/page';
import SignInPage from '@pages/auth/sign-in/page';
import SignUpPage from '@pages/auth/sign-up/page';
import CreatePage from '@pages/create/page';
import CreateRecipePage from '@pages/create/recipe/page';
import FavoriteTopicPage from '@pages/favorite-topic/page';
import FoodDetailPage from '@pages/food-detail/page';
import FoodMaterialsPage from '@pages/food-detail/materials/page';
import NotificationPage from '@pages/notification/page';
import ProfilePage from '@pages/profile/page';
import ProfileEditPage from '@pages/profile/edit/page';
import ProfilePremiumPage from '@pages/profile/premium/page';
import ProfileSecurityPage from '@pages/profile/security/page';
import SearchPage from '@pages/search/page';
import SearchResultPage from '@pages/search/result/page';
import SearchBarPage from '@pages/search/search-bar/page';
import SettingPage from '@pages/setting/page';
import SuccessPage from '@pages/success/page';
import TableSelectionPage from '@pages/table-selection/page';
import ViewVideoPage from '@pages/view-video/page';
import NotFound from '@pages/not-found';

const routes: RouteObject[] = [
    { path: '/', element: <HomePage /> },
    { path: '/auth/change-password', element: <ChangePasswordPage /> },
    { path: '/auth/forgot-password', element: <ForgotPasswordPage /> },
    { path: '/auth/otp', element: <OtpPage /> },
    { path: '/auth/sign-in', element: <SignInPage /> },
    { path: '/auth/sign-up', element: <SignUpPage /> },
    { path: '/create', element: <CreatePage /> },
    { path: '/create/recipe', element: <CreateRecipePage /> },
    { path: '/favorite-topic', element: <FavoriteTopicPage /> },
    { path: '/food-detail', element: <FoodDetailPage /> },
    { path: '/food-detail/materials', element: <FoodMaterialsPage /> },
    { path: '/notification', element: <NotificationPage /> },
    { path: '/profile', element: <ProfilePage /> },
    { path: '/profile/edit', element: <ProfileEditPage /> },
    { path: '/profile/premium', element: <ProfilePremiumPage /> },
    { path: '/profile/security', element: <ProfileSecurityPage /> },
    { path: '/search', element: <SearchPage /> },
    { path: '/search/result', element: <SearchResultPage /> },
    { path: '/search/search-bar', element: <SearchBarPage /> },
    { path: '/setting', element: <SettingPage /> },
    { path: '/success', element: <SuccessPage /> },
    { path: '/table-selection', element: <TableSelectionPage /> },
    { path: '/view-video', element: <ViewVideoPage /> },
    { path: '*', element: <NotFound /> }
];

export const router = createBrowserRouter(routes);

