import { createBrowserRouter } from "react-router";
import MainLayout from "./pages/MainLayout";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";
import CreatePostPage from "./pages/CreatePostPage";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import ReadLaterPage from "./pages/ReadLaterPage";
import NotFoundPage from "./pages/NotFoundPage";
import PrivateRoute from "./components/PrivateRoute";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            {
                index: true, 
                Component: HomePage 
            },
            { 
                path: 'login', 
                Component: LoginPage 
            },
            { 
                path: 'posts/:id', Component: PostPage },


            {
                Component: PrivateRoute,
                children: [
                    { 
                        path: 'posts/new', 
                        Component: CreatePostPage 
                    },
                    { 
                        path: 'profile', 
                        Component: ProfilePage 
                    },
                    { 
                        path: 'readlater', 
                        Component: ReadLaterPage 
                    }
                ]
            },


            { 
                path: '*', 
                Component: NotFoundPage 
            }
        ]
    }
])