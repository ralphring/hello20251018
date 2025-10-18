import React, { useState, useEffect } from 'react';
import { useContext } from 'react';
import { AuthContext } from '@/contexts/authContext';
import VideoUpload from '@/components/VideoUpload';
import VideoList from '@/components/VideoList';
import LoginForm from '@/components/LoginForm';
import { toast } from 'sonner';

interface HomeProps {
  toggleTheme: () => void;
  theme: string;
}

// 模拟的视频类型定义
export interface Video {
  id: string;
  title: string;
  description: string;
  uploadDate: string;
  thumbnailUrl: string;
  // 在实际应用中，这里会是视频的URL，但在模拟环境中我们使用占位符
  videoUrl: string;
  isShared: boolean;
  password: string | null;
}

const Home: React.FC<HomeProps> = ({ toggleTheme, theme }) => {
  const { isAuthenticated, setIsAuthenticated, logout } = useContext(AuthContext);
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 加载视频数据
  useEffect(() => {
    if (isAuthenticated) {
      loadVideos();
    }
    setIsLoading(false);
  }, [isAuthenticated]);

  // 从本地存储加载视频
  const loadVideos = () => {
    const storedVideos = localStorage.getItem('videos');
    if (storedVideos) {
      setVideos(JSON.parse(storedVideos));
    }
  };

  // 保存视频到本地存储
  const saveVideos = (updatedVideos: Video[]) => {
    setVideos(updatedVideos);
    localStorage.setItem('videos', JSON.stringify(updatedVideos));
  };

  // 处理视频上传
  const handleUpload = (video: Omit<Video, 'id' | 'uploadDate' | 'isShared' | 'password'>) => {
    const newVideo: Video = {
      ...video,
      id: Date.now().toString(),
      uploadDate: new Date().toISOString(),
      isShared: false,
      password: null
    };
    const updatedVideos = [...videos, newVideo];
    saveVideos(updatedVideos);
    toast.success('视频上传成功！');
  };

  // 处理视频删除
  const handleDelete = (id: string) => {
    const updatedVideos = videos.filter(video => video.id !== id);
    saveVideos(updatedVideos);
    toast.success('视频已删除！');
  };

  // 处理视频更新（分享设置）
  const handleUpdate = (updatedVideo: Video) => {
    const updatedVideos = videos.map(video => 
      video.id === updatedVideo.id ? updatedVideo : video
    );
    saveVideos(updatedVideos);
  };

  // 生成分享链接
  const generateShareLink = (id: string) => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/video/${id}`;
  };

  // 如果未登录，显示登录表单
  if (!isAuthenticated && !isLoading) {
    return <LoginForm setIsAuthenticated={setIsAuthenticated} />;
  }

  // 加载状态
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-lg">加载中...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* 顶部导航 */}
      <nav className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">视频分享平台</h1>
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            aria-label="切换主题"
          >
            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
          <button 
            onClick={logout}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
          >
            退出登录
          </button>
        </div>
      </nav>

      {/* 主内容区 */}
      <main>
        {/* 视频上传区域 */}
        <section className="mb-8">
          <VideoUpload onUpload={handleUpload} />
        </section>

        {/* 视频列表区域 */}
        <section>
          <h2 className="text-xl font-semibold mb-4">我的视频</h2>
          <VideoList 
            videos={videos} 
            onDelete={handleDelete} 
            onUpdate={handleUpdate}
            generateShareLink={generateShareLink}
          />
        </section>
      </main>
    </div>
  );
};

export default Home;